import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { getEvents } from '@/data/mockData';

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = getEvents().filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.venue.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Ticket className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
          </Link>
          <nav className="flex flex-wrap gap-2 sm:gap-4">
            <Link to="/"><Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">Home</Button></Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search events by name or venue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Events Grid */}
        <h2 className="text-3xl font-bold text-slate-900 mb-6">All Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => {
            const availableTickets = event.totalTickets - event.soldTickets;
            const isSoldOut = availableTickets === 0;

            return (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <CardHeader className="p-0">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-semibold text-slate-900 line-clamp-2">
                      {event.title}
                    </h4>
                    {isSoldOut && <Badge variant="destructive">Sold Out</Badge>}
                  </div>
                  <p className="text-slate-600 text-sm mb-3 line-clamp-2">{event.description}</p>
                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 flex justify-between items-center">
                  <div>
                    <p className="text-xl font-bold text-blue-600">${event.price}</p>
                    <p className="text-xs text-slate-500">{availableTickets} left</p>
                  </div>
                  <Link to={`/events/${event.id}`}>
                    <Button size="sm" disabled={isSoldOut} className="w-full sm:w-auto text-xs sm:text-sm">
                      {isSoldOut ? 'Sold Out' : 'Details'}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">No events found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
