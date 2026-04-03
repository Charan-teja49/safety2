import { useNavigate } from 'react-router';
import { ThemeToggle } from '../components/ThemeToggle';
import { Card, CardContent } from '../components/ui/card';
import { User, Shield, Palette, BookOpen } from 'lucide-react';
import { Footer } from '../components/Footer';

export function RoleSelection() {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'customer',
      title: 'Customer',
      description: 'Browse and purchase authentic handcrafts',
      icon: User,
      color: 'bg-blue-500',
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Manage platform operations',
      icon: Shield,
      color: 'bg-purple-500',
    },
    {
      id: 'artisan',
      title: 'Artisan',
      description: 'Showcase and sell your crafts',
      icon: Palette,
      color: 'bg-orange-500',
    },
    {
      id: 'consultant',
      title: 'Cultural Consultant',
      description: 'Review and verify cultural authenticity',
      icon: BookOpen,
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Cultural Handcrafts
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Preserving Culture Through Craft
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.id}
                className="cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                onClick={() => navigate(`/login/${role.id}`)}
              >
                <CardContent className="p-6 text-center">
                  <div className={`${role.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2">{role.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {role.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 text-sm text-gray-600 dark:text-gray-400">
          For demo: Use email like "customer@example.com" with password "password123"
        </p>
      </div>

      <Footer />
    </div>
  );
}
