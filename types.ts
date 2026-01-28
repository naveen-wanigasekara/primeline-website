
export interface BookingFormData {
  name: string;
  phone: string;
  pickup: string;
  destination: string;
  date: string;
  vehicleType: string;
  passengers: string;
  message: string;
}

export interface FleetItem {
  id: string;
  title: string;
  description: string;
  image: string;
  capacity: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Destination {
  name: string;
  image: string;
  description: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
}
