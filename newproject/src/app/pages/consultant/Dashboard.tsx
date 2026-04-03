import { useNavigate } from 'react-router';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { ThemeToggle } from '../../components/ThemeToggle';
import { LogOut, FileCheck, BookOpen, PenTool, AlertCircle } from 'lucide-react';
import { Footer } from '../../components/Footer';
import { Badge } from '../../components/ui/badge';

export function ConsultantDashboard() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const stats = [
    { label: 'Pending Reviews', value: '8', icon: AlertCircle, color: 'text-orange-600' },
    { label: 'Approved Products', value: '45', icon: FileCheck, color: 'text-green-600' },
    { label: 'Published Articles', value: '12', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Resources', value: '28', icon: PenTool, color: 'text-purple-600' },
  ];

  const pendingReviews = [
    {
      id: '1',
      productName: 'Traditional Madhubani Painting',
      artisan: 'Sita Devi',
      category: 'Paintings',
      submittedDate: '2026-02-20',
    },
    {
      id: '2',
      productName: 'Handwoven Pashmina Shawl',
      artisan: 'Abdul Rahman',
      category: 'Textiles',
      submittedDate: '2026-02-21',
    },
    {
      id: '3',
      productName: 'Blue Pottery Vase',
      artisan: 'Ravi Kumar',
      category: 'Pottery',
      submittedDate: '2026-02-22',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold">Cultural Consultant Dashboard</h1>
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Welcome, {user?.name}!</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Help preserve cultural authenticity
          </p>
        </div>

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

        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Pending Product Reviews</CardTitle>
              <Button onClick={() => navigate('/consultant/review')}>View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingReviews.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold">{product.productName}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      by {product.artisan} • {product.category}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Submitted: {product.submittedDate}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate('/consultant/review')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCheck className="w-5 h-5" />
                Review Products
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Verify cultural accuracy of products
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate('/consultant/blog')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Blog Management
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Publish cultural articles and stories
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-all" onClick={() => navigate('/consultant/resources')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PenTool className="w-5 h-5" />
                Educational Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage learning materials
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
