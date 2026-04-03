import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ThemeToggle } from '../../components/ThemeToggle';
import { LogOut, Package, Users, ShoppingCart, TrendingUp, BarChart3, Settings } from 'lucide-react';
import { Footer } from '../../components/Footer';

export function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    { label: 'Total Sales', value: '₹1,25,450', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Orders', value: '234', icon: ShoppingCart, color: 'text-blue-600' },
    { label: 'Active Users', value: '1,432', icon: Users, color: 'text-purple-600' },
    { label: 'Total Products', value: '156', icon: Package, color: 'text-orange-600' },
  ];

  const menuItems = [
    { label: 'Manage Products', icon: Package, action: () => navigate('/admin/products') },
    { label: 'Manage Users', icon: Users, action: () => navigate('/admin/users') },
    { label: 'Order Management', icon: ShoppingCart, action: () => navigate('/admin/orders') },
    { label: 'Reports & Analytics', icon: BarChart3, action: () => navigate('/admin/analytics') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8 flex-1">
        <h2 className="text-3xl font-bold mb-8">Dashboard Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <Icon className={`w-10 h-10 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.label}
                className="cursor-pointer hover:shadow-lg transition-all"
                onClick={item.action}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Icon className="w-6 h-6" />
                    {item.label}
                  </CardTitle>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span>New order #ORD123 received</span>
                <span className="text-gray-500">2 hours ago</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span>New artisan registered: Maria Artisan</span>
                <span className="text-gray-500">5 hours ago</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                <span>Product "Traditional Madhubani Painting" updated</span>
                <span className="text-gray-500">1 day ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
