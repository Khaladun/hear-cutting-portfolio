"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Scissors,
  Clock,
  Award,
  MapPin,
  Phone,
  Mail,
  Star,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    {
      title: "Classic Cut",
      description: "Traditional haircut with precision styling",
      price: "$35",
      duration: "30 min",
    },
    {
      title: "Premium Cut & Style",
      description: "Complete haircut with wash and styling",
      price: "$55",
      duration: "45 min",
    },
    {
      title: "Beard Trim",
      description: "Professional beard shaping and grooming",
      price: "$25",
      duration: "20 min",
    },
    {
      title: "Hair Coloring",
      description: "Full color treatment with expert consultation",
      price: "$85",
      duration: "90 min",
    },
    {
      title: "Kids Cut",
      description: "Gentle and patient haircuts for children",
      price: "$25",
      duration: "25 min",
    },
    {
      title: "Hot Towel Shave",
      description: "Luxurious traditional straight razor shave",
      price: "$45",
      duration: "40 min",
    },
  ];

  const testimonials = [
    {
      name: "Michael Chen",
      rating: 5,
      text: "Best haircut I've had in years. The attention to detail is incredible.",
    },
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Professional service in a welcoming atmosphere. Highly recommend!",
    },
    {
      name: "David Martinez",
      rating: 5,
      text: "Been coming here for 3 years. Consistently excellent results.",
    },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-slate-800 to-slate-600 rounded-lg flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Elite Cuts</h1>
                <p className="text-xs text-slate-600">Premium Barbershop</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-slate-900 hover:bg-slate-800"
              >
                Book Now
              </Button>
            </nav>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <nav className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-slate-900 hover:bg-slate-800"
              >
                Book Now
              </Button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-block">
                  <span className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-full">
                    Premium Hair Care Since 2015
                  </span>
                </div>
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                  Where Style
                  <br />
                  <span className="text-slate-600">Meets Precision</span>
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                  Experience the art of grooming at Elite Cuts. Our master
                  barbers combine traditional techniques with modern styles to
                  deliver exceptional results.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => scrollToSection("contact")}
                    size="lg"
                    className="bg-slate-900 hover:bg-slate-800 px-8 h-14 text-lg"
                  >
                    Book Appointment
                  </Button>
                  <Button
                    onClick={() => scrollToSection("services")}
                    size="lg"
                    variant="outline"
                    className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-8 h-14 text-lg"
                  >
                    View Services
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
                  <div>
                    <div className="text-3xl font-bold text-slate-900">
                      15K+
                    </div>
                    <div className="text-sm text-slate-600">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">8+</div>
                    <div className="text-sm text-slate-600">
                      Years Experience
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">4.9</div>
                    <div className="text-sm text-slate-600">Average Rating</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden shadow-2xl">
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <img
                      src="https://donovanhairandbeauty.co.uk/wp-content/uploads/2023/07/mens-cut-1.jpg"
                      alt="Barbershop"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        Award Winning
                      </div>
                      <div className="text-xs text-slate-600">
                        Best Barbershop 2023
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-slate-600 font-medium uppercase tracking-wider text-sm">
                Our Services
              </span>
              <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-3">
                Premium Services
              </h3>
              <p className="text-xl text-slate-600 mt-4 max-w-2xl mx-auto">
                From classic cuts to modern styles, we offer a complete range of
                professional grooming services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card
                  key={index}
                  className="border-2 border-slate-200 hover:border-slate-900 transition-all duration-300 hover:shadow-xl group"
                >
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-slate-100 group-hover:bg-slate-900 transition-colors rounded-xl flex items-center justify-center mb-6">
                      <Scissors className="w-7 h-7 text-slate-900 group-hover:text-white transition-colors" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-3">
                      {service.title}
                    </h4>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-200">
                      <div className="flex items-center text-slate-600">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="text-sm">{service.duration}</span>
                      </div>
                      <div className="text-2xl font-bold text-slate-900">
                        {service.price}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-slate-400 font-medium uppercase tracking-wider text-sm">
                  About Us
                </span>
                <h3 className="text-4xl sm:text-5xl font-bold mt-3 mb-6">
                  Crafting Excellence Since 2015
                </h3>
                <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                  <p>
                    Elite Cuts was founded with a simple mission: to provide
                    exceptional grooming services in a comfortable, welcoming
                    environment. Our team of experienced barbers brings decades
                    of combined expertise to every cut.
                  </p>
                  <p>
                    We believe that a great haircut is more than just a
                    service—it's an experience. From the moment you walk through
                    our doors, you'll feel the difference that attention to
                    detail and genuine care makes.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 mt-10">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">
                        Expert Barbers
                      </div>
                      <div className="text-slate-400 text-sm">
                        Certified professionals with years of experience
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">
                        Flexible Hours
                      </div>
                      <div className="text-slate-400 text-sm">
                        Open 7 days a week to serve you better
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="aspect-video rounded-2xl bg-white/10 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center text-white/20">
                    <img
                      src="https://www.barberstake.com/wp-content/uploads/2025/02/Boys-Haircuts-995x503.jpg"
                      alt="Barbershop Team"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="aspect-square rounded-xl bg-white/10 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-white/20">
                      <img
                        src="https://img.freepik.com/free-photo/front-view-woman-getting-haircut-home_23-2148817193.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Haircut Example"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="aspect-square rounded-xl bg-white/10 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-white/20">
                      <img
                        src="https://i.pinimg.com/564x/f5/dd/e2/f5dde21a2d9795f720a4c9744c8d1e04.jpg"
                        alt="Salon Interior"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-slate-600 font-medium uppercase tracking-wider text-sm">
                Testimonials
              </span>
              <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-3">
                What Our Clients Say
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="border-2 border-slate-200 hover:shadow-xl transition-shadow"
                >
                  <CardContent className="p-8">
                    <div className="flex space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      "{testimonial.text}"
                    </p>
                    <div className="font-semibold text-slate-900">
                      {testimonial.name}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-slate-100"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-slate-600 font-medium uppercase tracking-wider text-sm">
                Get In Touch
              </span>
              <h3 className="text-4xl sm:text-5xl font-bold text-slate-900 mt-3">
                Visit Us Today
              </h3>
              <p className="text-xl text-slate-600 mt-4 max-w-2xl mx-auto">
                Ready for a fresh look? Book your appointment now or walk in
                during our business hours.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="border-2 border-slate-200">
                <CardContent className="p-10">
                  <h4 className="text-2xl font-bold text-slate-900 mb-8">
                    Contact Information
                  </h4>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-slate-900" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">
                          Address
                        </div>
                        <div className="text-slate-600">
                          123 Main Street, Downtown
                          <br />
                          New York, NY 10001
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-slate-900" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">
                          Phone
                        </div>
                        <div className="text-slate-600">(555) 123-4567</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-slate-900" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">
                          Email
                        </div>
                        <div className="text-slate-600">info@elitecuts.com</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-slate-900" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 mb-1">
                          Business Hours
                        </div>
                        <div className="text-slate-600">
                          Mon-Fri: 9:00 AM - 8:00 PM
                          <br />
                          Sat-Sun: 10:00 AM - 6:00 PM
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-slate-200">
                <CardContent className="p-10">
                  <h4 className="text-2xl font-bold text-slate-900 mb-8">
                    Book an Appointment
                  </h4>
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none transition-colors"
                        placeholder="Your phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Service
                      </label>
                      <select className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none transition-colors">
                        <option>Select a service</option>
                        {services.map((service, index) => (
                          <option key={index}>{service.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-900 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-slate-900 focus:outline-none transition-colors"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 h-12 text-lg"
                    >
                      Book Appointment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-slate-900" />
                </div>
                <div>
                  <h5 className="text-xl font-bold">Elite Cuts</h5>
                  <p className="text-sm text-slate-400">Premium Barbershop</p>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed max-w-md">
                Where style meets precision. Experience the art of grooming with
                our expert barbers.
              </p>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Quick Links</h6>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("services")}
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>
            <div>
              <h6 className="font-semibold mb-4">Connect</h6>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="#"
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="#"
                  className="block text-slate-400 hover:text-white transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Elite Cuts. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
