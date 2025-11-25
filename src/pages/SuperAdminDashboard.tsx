import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, LogOut, Users, DollarSign, TrendingUp, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { getEvents, mockSubAdmins, getUsers, getTickets } from '@/data/mockData';

export default function SuperAdminDashboard() {
  const navigate = useNavigate();
  const { isAuthenticated, role, logout } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || role !== 'superadmin') {
      navigate('/login/superadmin');
    }
  }, [isAuthenticated, role, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Calculate analytics
  const totalEvents = getEvents().length;
  const totalTicketsSold = getEvents().reduce((sum, event) => sum + event.soldTickets, 0);
  const totalRevenue = getEvents().reduce((sum, event) => sum + (event.soldTickets * event.price), 0);
  const potentialRevenue = getEvents().reduce((sum, event) => sum + (event.totalTickets * event.price), 0);
  const totalUsers = getUsers().length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Ticket className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
              <p className="text-xs text-slate-600">Super Admin Dashboard</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
            <Link to="/">
              <Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">View Site</Button>
            </Link>
            <Button variant="outline" onClick={handleLogout} className="text-xs sm:text-sm px-2 sm:px-4">
              <LogOut className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
              <span className="sm:hidden">Out</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-8">Platform Overview</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{totalEvents}</div>
              <p className="text-xs text-slate-600 mt-1">Active on platform</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Tickets Sold</CardTitle>
              <Ticket className="h-4 w-4 text-slate-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{totalTicketsSold}</div>
              <p className="text-xs text-slate-600 mt-1">Across all events</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-slate-600 mt-1">Generated revenue</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Potential Revenue</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">${potentialRevenue.toLocaleString()}</div>
              <p className="text-xs text-slate-600 mt-1">If all tickets sold</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
              <User className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-600">{totalUsers}</div>
              <p className="text-xs text-slate-600 mt-1">Registered users</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="subadmins" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="subadmins">Sub Admins</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="events">All Events</TabsTrigger>
          </TabsList>

          {/* Sub Admins Tab */}
          <TabsContent value="subadmins">
            <Card className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Sub Admin Management
              </CardTitle>
              <Button>Add Sub Admin</Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Events Created</TableHead>
                  <TableHead>Joined Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSubAdmins.map((admin) => {
                  const adminEvents = getEvents().filter(e => e.subAdminId === admin.id);
                  return (
                    <TableRow key={admin.id}>
                      <TableCell className="font-medium">{admin.name}</TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell>{adminEvents.length}</TableCell>
                      <TableCell>{new Date(admin.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="destructive" size="sm">Delete</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Registered Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                {getUsers().length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    No users registered yet
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Tickets Purchased</TableHead>
                        <TableHead>Total Spent</TableHead>
                        <TableHead>Joined Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getUsers().map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.phone}</TableCell>
                          <TableCell>{user.totalTicketsPurchased}</TableCell>
                          <TableCell className="text-green-600 font-semibold">
                            ${user.totalSpent.toLocaleString()}
                          </TableCell>
                          <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>All Events Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Tickets Sold</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                {getEvents().map((event) => {
                  const revenue = event.soldTickets * event.price;
                  const soldPercentage = (event.soldTickets / event.totalTickets) * 100;
                  const isSoldOut = event.soldTickets === event.totalTickets;
                  
                  return (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">{event.title}</TableCell>
                      <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {event.soldTickets} / {event.totalTickets}
                        <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1">
                          <div 
                            className="bg-blue-600 h-1.5 rounded-full"
                            style={{ width: `${soldPercentage}%` }}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-green-600">
                        ${revenue.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {isSoldOut ? (
                          <Badge variant="destructive">Sold Out</Badge>
                        ) : (
                          <Badge variant="default">On Sale</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
