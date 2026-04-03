import { useRef, useState, type PointerEvent } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { api } from '../lib/api';
import { useLocalization } from '../contexts/LocalizationContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const faqs = [
  { question: 'What is your shipping policy?', answer: 'We offer free shipping on orders above ₹2000. Standard delivery takes 5-7 business days.' },
  { question: 'How do I return a product?', answer: 'You can return products within 7 days of delivery. Please contact support@handcrafts.com to initiate a return.' },
  { question: 'Can I request custom orders?', answer: 'Yes! Many of our artisans accept custom orders. Please contact the artisan directly through their profile.' },
  { question: 'How do I track my order?', answer: 'You can track your order from your Profile > Order History section.' },
];

export function Chatbot() {
  const { t } = useLocalization();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dragRef = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! How can I help you today? You can ask about shipping, returns, tracking, or custom orders.',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const panelStyle = {
    right: `${position.x}px`,
    bottom: `${position.y}px`,
  } as const;

  const onDragStart = (event: PointerEvent<HTMLDivElement>) => {
    const currentTarget = event.currentTarget;
    currentTarget.setPointerCapture(event.pointerId);
    const rect = currentTarget.getBoundingClientRect();
    dragRef.current = {
      x: position.x,
      y: position.y,
      dx: event.clientX - rect.left,
      dy: event.clientY - rect.top,
    };
  };

  const onDragMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const width = 320;
    const height = 420;
    const nextRight = Math.min(
      Math.max(window.innerWidth - (event.clientX - dragRef.current.dx) - width, 8),
      window.innerWidth - width - 8,
    );
    const nextBottom = Math.min(
      Math.max(window.innerHeight - (event.clientY - dragRef.current.dy) - height, 8),
      window.innerHeight - height - 8,
    );
    setPosition({ x: nextRight, y: nextBottom });
  };

  const onDragEnd = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    dragRef.current = null;
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const messageToSend = inputValue.trim();

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageToSend,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await api.node.chatbotMessage(messageToSend);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.reply,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch {
      let botResponse = "I'm here to help! For specific queries, please contact support@handcrafts.com";

      const lowerInput = messageToSend.toLowerCase();
      const matchedFaq = faqs.find(faq =>
        lowerInput.includes(faq.question.toLowerCase().split(' ')[0]) ||
        lowerInput.includes('shipping') && faq.question.includes('shipping') ||
        lowerInput.includes('return') && faq.question.includes('return') ||
        lowerInput.includes('custom') && faq.question.includes('custom') ||
        lowerInput.includes('track') && faq.question.includes('track')
      );

      if (matchedFaq) {
        botResponse = matchedFaq.answer;
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed rounded-full w-14 h-14 shadow-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 z-50"
        style={panelStyle}
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <div className="fixed w-80 h-[26rem] bg-white dark:bg-gray-800 rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200 dark:border-gray-700" style={panelStyle}>
      <div
        className="bg-[var(--color-primary)] text-white p-4 rounded-t-lg flex justify-between items-center cursor-grab active:cursor-grabbing"
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
      >
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          <span className="font-semibold">{t('chatbot_title', 'Chat Support')}</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(false)}
          className="text-white hover:bg-white/20"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
              }`}
            >
              <p className="text-sm">{message.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon" disabled={isLoading}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
