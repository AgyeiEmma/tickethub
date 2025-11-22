import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Ticket, ArrowLeft, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { mockEvents } from '@/data/mockData';

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = mockEvents.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Event Not Found</h2>
          <Link to="/events">
            <Button>Back to Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const availableTickets = event.totalTickets - event.soldTickets;
  const isSoldOut = availableTickets === 0;
  const soldPercentage = (event.soldTickets / event.totalTickets) * 100;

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
            <Link to="/events"><Button variant="ghost" className="text-xs sm:text-sm px-2 sm:px-4">All Events</Button></Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 text-xs sm:text-sm px-2 sm:px-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <img 
              src={event.image} 
              alt={event.title}
              className="w-full h-96 object-cover rounded-lg mb-6"
            />
            
            <h1 className="text-4xl font-bold text-slate-900 mb-4">{event.title}</h1>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="h-5 w-5" />
                <span>{new Date(event.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-semibold">{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="h-5 w-5" />
                <span>{event.venue}</span>
              </div>
            </div>

            <div className="prose max-w-none">
              <h2 className="text-2xl font-semibold text-slate-900 mb-3">About This Event</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{event.description}</p>
            </div>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 bg-white">
              <CardContent className="p-6">
                <div className="mb-6">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-3xl font-bold text-blue-600">${event.price}</span>
                    <span className="text-slate-600">per ticket</span>
                  </div>
                  {isSoldOut && (
                    <Badge variant="destructive" className="w-full justify-center py-2">
                      SOLD OUT
                    </Badge>
                  )}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Tickets Available
                    </span>
                    <span className="font-semibold text-slate-900">
                      {availableTickets} / {event.totalTickets}
                    </span>
                  </div>
                  
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${soldPercentage}%` }}
                    />
                  </div>
                  
                  <p className="text-xs text-slate-500 text-center">
                    {soldPercentage.toFixed(0)}% sold
                  </p>
                </div>

                <Button 
                  className="w-full text-sm sm:text-base" 
                  size="lg"
                  disabled={isSoldOut}
                  onClick={() => navigate(`/checkout/${event.id}`)}
                >
                  {isSoldOut ? 'Sold Out' : 'Buy Tickets'}
                </Button>

                <p className="text-xs text-slate-500 text-center mt-4">
                  Secure checkout • Instant confirmation
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
