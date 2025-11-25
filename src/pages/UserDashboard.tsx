import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, LogOut, User as UserIcon, Calendar, MapPin, DollarSign, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { getTicketsByUserId, getEvents, getUsers } from '@/data/mockData';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { isAuthenticated, role, logout, userId, email } = useAuth();
  const [userTickets, setUserTickets] = useState(getTicketsByUserId(userId || ''));
  const [user, setUser] = useState(getUsers().find(u => u.id === userId));

  useEffect(() => {
    if (!isAuthenticated || role !== 'user') {
      navigate('/user/auth');
    }
  }, [isAuthenticated, role, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const events = getEvents();
  const ticketsWithEvents = userTickets.map(ticket => ({
    ...ticket,
    event: events.find(e => e.id === ticket.eventId),
  }));

  const upcomingTickets = ticketsWithEvents.filter(t => !t.isUsed);
  const pastTickets = ticketsWithEvents.filter(t => t.isUsed);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2">
              <Ticket className="h-8 w-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
            </Link>
            <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
              <Link to="/events">
                <Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">Browse Events</Button>
              </Link>
              <Button variant="outline" onClick={handleLogout} className="text-xs sm:text-sm px-2 sm:px-4">
                <LogOut className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* User Profile Section */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border-2 border-white">
                  <AvatarFallback className="bg-white text-purple-600 text-xl font-bold">
                    {user?.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-bold">{user?.name}</h2>
                  <p className="text-purple-100">{email}</p>
                  <p className="text-sm text-purple-100 mt-1">{user?.phone}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-purple-100">Total Tickets</p>
                  <p className="text-3xl font-bold">{user?.totalTicketsPurchased || 0}</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4">
                  <p className="text-sm text-purple-100">Total Spent</p>
                  <p className="text-3xl font-bold">${user?.totalSpent || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tickets Section */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="upcoming">
              Upcoming Tickets ({upcomingTickets.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Past Tickets ({pastTickets.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingTickets.length === 0 ? (
              <Card className="bg-white">
                <CardContent className="py-12 text-center">
                  <Ticket className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No Upcoming Tickets</h3>
                  <p className="text-slate-600 mb-6">Start exploring events and book your tickets!</p>
                  <Link to="/events">
                    <Button>Browse Events</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {upcomingTickets.map((ticket) => (
                  <Card key={ticket.id} className="bg-white hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-4">
                        <img
                          src={ticket.event?.image}
                          alt={ticket.event?.title}
                          className="w-full md:w-48 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-slate-900">{ticket.event?.title}</h3>
                              <Badge className="mt-2">Active</Badge>
                            </div>
                            <Button variant="outline" size="sm">
                              <QrCode className="h-4 w-4 mr-2" />
                              View QR
                            </Button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-sm">
                            <div className="flex items-center gap-2 text-slate-600">
                              <Calendar className="h-4 w-4" />
                              <span>{ticket.event?.date} at {ticket.event?.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <MapPin className="h-4 w-4" />
                              <span>{ticket.event?.venue}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <Ticket className="h-4 w-4" />
                              <span>Quantity: {ticket.quantity}</span>
                            </div>
                          </div>
                          <div className="mt-3 text-sm text-slate-500">
                            Purchased on {new Date(ticket.purchaseDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            {pastTickets.length === 0 ? (
              <Card className="bg-white">
                <CardContent className="py-12 text-center">
                  <Ticket className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">No Past Tickets</h3>
                  <p className="text-slate-600">Your attended events will appear here</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {pastTickets.map((ticket) => (
                  <Card key={ticket.id} className="bg-white opacity-75">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-4">
                        <img
                          src={ticket.event?.image}
                          alt={ticket.event?.title}
                          className="w-full md:w-48 h-32 object-cover rounded-lg grayscale"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-slate-900">{ticket.event?.title}</h3>
                              <Badge variant="secondary" className="mt-2">Used</Badge>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-sm">
                            <div className="flex items-center gap-2 text-slate-600">
                              <Calendar className="h-4 w-4" />
                              <span>{ticket.event?.date} at {ticket.event?.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <MapPin className="h-4 w-4" />
                              <span>{ticket.event?.venue}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                              <Ticket className="h-4 w-4" />
                              <span>Quantity: {ticket.quantity}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
