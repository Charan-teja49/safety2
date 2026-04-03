import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function Signup() {
  const { role } = useParams<{ role: UserRole }>();
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const roleTitle = role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email && !formData.phone) {
      toast.error("Provide email or phone");
      return;
    }

    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      toast.error("Phone must be 10 digits");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);

    const success = await signup({
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      role: role as UserRole
    });

    setLoading(false);

    if (success) {
      toast.success("Signup successful");
      navigate(`/login/${role}`);
    } else {
      toast.error("Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">{roleTitle} Signup</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">

            {/* EMAIL */}
            <Input
              name="email"
              placeholder="Email (optional)"
              value={formData.email}
              onChange={handleChange}
            />

            {/* PHONE */}
            <Input
              name="phone"
              placeholder="Phone (10 digits)"
              value={formData.phone}
              onChange={handleChange}
            />

            {/* PASSWORD */}
            <div className="flex gap-2">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />

              <Button
                type="button"
                variant="outline"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </Button>
            </div>

            {/* CONFIRM PASSWORD */}
            <Input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            {/* BUTTON */}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating..." : "Sign Up"}
            </Button>

            <Link to={`/login/${role}`} className="block text-center text-blue-500">
              Already have an account? Login
            </Link>

          </form>
        </CardContent>
      </Card>

    </div>
  );
}