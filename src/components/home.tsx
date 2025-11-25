import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getEvents } from '@/data/mockData';

function Home() {
  const featuredEvents = getEvents().slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Ticket className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
          </div>
          <nav className="flex flex-wrap gap-2 sm:gap-4 items-center">
            <Link to="/events">
              <Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">All Events</Button>
            </Link>
            <Link to="/user/auth">
              <Button variant="default" className="text-xs sm:text-sm px-2 sm:px-4 bg-purple-600 hover:bg-purple-700">Sign In</Button>
            </Link>
            <Link to="/login/subadmin">
              <Button variant="outline" className="text-xs sm:text-sm px-2 sm:px-4">Sub Admin</Button>
            </Link>
            <Link to="/login/superadmin">
              <Button variant="outline" className="text-xs sm:text-sm px-2 sm:px-4">Super Admin</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold text-slate-900 mb-4">
          Discover Amazing Events
        </h2>
        <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
          Book tickets for concerts, conferences, exhibitions, and more. 
          Secure, fast, and easy.
        </p>
        <Link to="/events">
          <Button size="lg" className="text-sm sm:text-lg px-4 sm:px-8">
            Browse All Events
          </Button>
        </Link>
      </section>

      {/* Featured Events */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="text-3xl font-bold text-slate-900 mb-8">Featured Events</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.map((event) => {
            const availableTickets = event.totalTickets - event.soldTickets;
            const isSoldOut = availableTickets === 0;

            return (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-slate-900 line-clamp-2">
                      {event.title}
                    </h4>
                    {isSoldOut && <Badge variant="destructive">Sold Out</Badge>}
                  </div>
                  <p className="text-slate-600 mb-4 line-clamp-2">{event.description}</p>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between items-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">${event.price}</p>
                    <p className="text-xs text-slate-500">{availableTickets} tickets left</p>
                  </div>
                  <Link to={`/events/${event.id}`}>
                    <Button disabled={isSoldOut} className="w-full sm:w-auto">
                      {isSoldOut ? 'Sold Out' : 'View Details'}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 TicketHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;