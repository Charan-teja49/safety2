import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ThemeToggle } from '../components/ThemeToggle';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function Login() {
  const { role } = useParams<{ role: UserRole }>();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [inputValue, setInputValue] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const roleTitle = role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    const success = await login(inputValue.trim(), password, role as UserRole);

    setLoading(false);

    if (success) {
      toast.success('Login successful!');

      switch (role) {
        case 'customer':
          navigate('/customer/home');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'artisan':
          navigate('/artisan/dashboard');
          break;
        case 'consultant':
          navigate('/consultant/dashboard');
          break;
      }

    } else {
      toast.error('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 px-4">

      <div className="absolute top-4 left-4">
        <Button variant="ghost" onClick={() => navigate('/')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">{roleTitle} Login</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">

            {/* EMAIL / PHONE */}
            <div>
              <Label>Email / Phone</Label>
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter email or 10-digit phone"
                required
              />
            </div>

            {/* PASSWORD */}
            <div>
              <Label>Password</Label>

              <div className="flex gap-2">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </Button>
              </div>
            </div>

            {/* BUTTON */}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>

            {/* LINKS */}
            <div className="text-center space-y-2">
              <Link to={`/signup/${role}`} className="text-sm text-blue-600 hover:underline block">
                Don't have an account? Sign up
              </Link>
              <Link to="/forgot-password" className="text-sm text-gray-600 hover:underline block">
                Forgot Password?
              </Link>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}