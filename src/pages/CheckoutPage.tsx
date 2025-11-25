import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Ticket, Mail, Phone, User, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { getEvents, addTicket, updateEvent, updateUser, getUsers } from '@/data/mockData';

export default function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAuthenticated, role, userId } = useAuth();
  const event = getEvents().find(e => e.id === id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: 1,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is logged in
    if (!isAuthenticated || role !== 'user') {
      toast({
        title: 'Login Required',
        description: 'Please login to purchase tickets',
        variant: 'destructive',
      });
      navigate('/user/auth');
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    if (formData.quantity < 1 || formData.quantity > (event.totalTickets - event.soldTickets)) {
      toast({
        title: 'Invalid Quantity',
        description: `Please select between 1 and ${event.totalTickets - event.soldTickets} tickets`,
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Create ticket
      const newTicket = {
        id: `ticket-${Date.now()}`,
        eventId: event.id,
        userId: userId || '',
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        qrCode: `QR-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        purchaseDate: new Date().toISOString(),
        isUsed: false,
        quantity: formData.quantity,
      };

      addTicket(newTicket);

      // Update event sold tickets
      updateEvent(event.id, {
        soldTickets: event.soldTickets + formData.quantity,
      });

      // Update user stats
      const user = getUsers().find(u => u.id === userId);
      if (user) {
        updateUser(userId || '', {
          totalTicketsPurchased: user.totalTicketsPurchased + formData.quantity,
          totalSpent: user.totalSpent + (event.price * formData.quantity),
        });
      }

      setIsProcessing(false);
      setIsPurchased(true);
      
      toast({
        title: 'Purchase Successful!',
        description: 'Check your dashboard for your tickets with QR code',
      });

      // Redirect to user dashboard after 3 seconds
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 3000);
    }, 2000);
  };

  if (isPurchased) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md w-full bg-white">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Purchase Complete!</h2>
            <p className="text-slate-600 mb-6">
              Your {formData.quantity} ticket{formData.quantity > 1 ? 's have' : ' has'} been added to your dashboard
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-blue-900">
                Your unique QR code ticket{formData.quantity > 1 ? 's are' : ' is'} ready! Present {formData.quantity > 1 ? 'them' : 'it'} at the venue entrance for validation.
              </p>
            </div>
            <Link to="/user/dashboard">
              <Button className="w-full">View My Tickets</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <Ticket className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-slate-900">TicketHub</h1>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="name"
                          type="text"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="quantity">Number of Tickets</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        max={event.totalTickets - event.soldTickets}
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                        required
                      />
                      <p className="text-xs text-slate-500">
                        {event.totalTickets - event.soldTickets} tickets available
                      </p>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Processing...' : `Pay $${event.price * formData.quantity}`}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">{event.title}</h3>
                    <p className="text-sm text-slate-600">{event.venue}</p>
                    <p className="text-sm text-slate-600">
                      {new Date(event.date).toLocaleDateString()} at {event.time}
                    </p>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-600">Ticket Price</span>
                      <span className="font-semibold">${event.price}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-600">Service Fee</span>
                      <span className="font-semibold">$0</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between">
                      <span className="font-bold text-slate-900">Total</span>
                      <span className="font-bold text-blue-600 text-xl">${event.price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
