import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Calendar, MapPin, Clock, Users, Filter } from 'lucide-react';
import { upcomingEvents } from '../data/mock';

const EventsPage = () => {
  const [selectedType, setSelectedType] = useState('');
  const [showPastEvents] = useState(false);

  const eventTypes = ['Semua', ...new Set(upcomingEvents.map(event => event.type))];
  
  const currentDate = new Date();
  const filteredEvents = upcomingEvents.filter(event => {
    const eventDate = new Date(event.date);
    const matchesType = selectedType === '' || selectedType === 'Semua' || event.type === selectedType;
    const matchesTimeFilter = showPastEvents || eventDate >= currentDate;
    return matchesType && matchesTimeFilter;
  });

  const upcomingEventsFiltered = filteredEvents.filter(event => new Date(event.date) >= currentDate);
  const pastEvents = filteredEvents.filter(event => new Date(event.date) < currentDate);

  const handleRegister = (eventId) => {
    // Mock registration functionality
    alert(`Pendaftaran untuk acara berhasil! ID Acara: ${eventId}`);
  };

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Acara &{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Kegiatan
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Ikut serta dalam berbagai kegiatan menarik yang dirancang untuk mempererat tali persaudaraan 
              dan mengembangkan potensi anggota komunitas
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="text-gray-700 font-medium">Filter berdasarkan tipe:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type || (selectedType === '' && type === 'Semua') ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType(type === 'Semua' ? '' : type)}
                  className={`${
                    selectedType === type || (selectedType === '' && type === 'Semua')
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'border-orange-500 text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Acara Mendatang
            </h2>
            <p className="text-xl text-gray-600">
              Jangan lewatkan kesempatan untuk berpartisipasi dalam kegiatan-kegiatan menarik
            </p>
          </div>

          {upcomingEventsFiltered.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Belum ada acara mendatang</h3>
              <p className="text-gray-500">Pantau terus halaman ini untuk update acara terbaru</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEventsFiltered.map((event) => (
                <Card key={event.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-3">
                          <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                            {event.type}
                          </Badge>
                          {event.registrationRequired && (
                            <Badge variant="outline" className="border-red-500 text-red-600">
                              Perlu Registrasi
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl font-bold text-gray-900 mb-3">
                          {event.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                          {event.description}
                        </CardDescription>
                      </div>
                    </div>
                    
                    <div className="space-y-3 pt-4 border-t">
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <Calendar className="h-4 w-4 text-orange-500" />
                        <span>
                          {new Date(event.date).toLocaleDateString('id-ID', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <Clock className="h-4 w-4 text-orange-500" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-sm text-gray-600">
                        <MapPin className="h-4 w-4 text-orange-500" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    {event.registrationRequired ? (
                      <Button 
                        className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                        onClick={() => handleRegister(event.id)}
                      >
                        Daftar Sekarang
                      </Button>
                    ) : (
                      <Button variant="outline" className="w-full border-orange-500 text-orange-600 hover:bg-orange-50">
                        <Users className="h-4 w-4 mr-2" />
                        Acara Terbuka
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Calendar CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Jangan Lewatkan Acara Menarik Lainnya
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Bergabunglah dengan komunitas dan dapatkan notifikasi untuk setiap acara baru
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-full">
              <Calendar className="h-5 w-5 mr-2" />
              Lihat Kalender Lengkap
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-full">
              <Users className="h-5 w-5 mr-2" />
              Bergabung dengan Komunitas
            </Button>
          </div>
        </div>
      </section>

      {/* Event Guidelines */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Panduan Mengikuti Acara
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Informasi penting yang perlu Anda ketahui sebelum mengikuti acara komunitas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Registrasi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Untuk acara yang memerlukan registrasi, daftarkan diri Anda maksimal 3 hari sebelum acara dimulai.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Ketepatan Waktu</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Harap datang 15 menit sebelum acara dimulai untuk registrasi ulang dan persiapan.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-red-500 to-pink-600 p-3 rounded-full w-fit mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Lokasi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Pastikan Anda mengetahui lokasi acara dan rute perjalanan sebelum hari pelaksanaan.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;