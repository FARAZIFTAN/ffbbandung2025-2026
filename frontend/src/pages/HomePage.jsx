import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Users, Calendar, MapPin, ArrowRight, Heart, Globe, BookOpen } from 'lucide-react';
import { communityInfo, newsArticles, upcomingEvents } from '../data/mock';

const HomePage = () => {
  const latestNews = newsArticles.slice(0, 3);
  const nextEvents = upcomingEvents.slice(0, 2);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2523f97316%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%224%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Komunitas{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Flobamora
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              {communityInfo.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 rounded-full">
                <Link to="/about" className="flex items-center space-x-2">
                  <span>Pelajari Lebih Lanjut</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-3 rounded-full">
                <Link to="/members" className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Bergabung Sekarang</span>
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">{communityInfo.members}</div>
                <div className="text-gray-600">Anggota Aktif</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">{communityInfo.regions.length}</div>
                <div className="text-gray-600">Daerah Terwakili</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600">{new Date().getFullYear() - parseInt(communityInfo.founded)}</div>
                <div className="text-gray-600">Tahun Berdiri</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Bergabung dengan Flobamora?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Temukan nilai-nilai dan manfaat menjadi bagian dari komunitas terbesar Indonesia Timur
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-orange-50 to-red-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Persaudaraan Kuat</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Membangun ikatan persaudaraan yang erat antar sesama putra-putri Indonesia Timur di manapun berada.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-yellow-50 to-orange-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Pelestarian Budaya</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Melestarikan dan mempromosikan kekayaan budaya Maluku, Papua, dan Nusa Tenggara Timur.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-red-50 to-pink-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-red-500 to-pink-600 p-3 rounded-full w-fit mb-4">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Pengembangan Diri</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Berbagai program pendidikan, pelatihan, dan networking untuk mengembangkan potensi anggota.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Berita Terkini</h2>
              <p className="text-xl text-gray-600">Informasi terbaru tentang kegiatan dan perkembangan komunitas</p>
            </div>
            <Button variant="outline" className="hidden md:block border-orange-500 text-orange-600 hover:bg-orange-50">
              <Link to="/news" className="flex items-center space-x-2">
                <span>Lihat Semua</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestNews.map((article) => (
              <Card key={article.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <Link to={`/news/${article.id}`}>
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                        {article.category}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        {new Date(article.date).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
              <Link to="/news" className="flex items-center space-x-2">
                <span>Lihat Semua Berita</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Acara Mendatang</h2>
              <p className="text-xl text-gray-600">Jangan lewatkan kegiatan menarik yang akan datang</p>
            </div>
            <Button variant="outline" className="hidden md:block border-orange-500 text-orange-600 hover:bg-orange-50">
              <Link to="/events" className="flex items-center space-x-2">
                <span>Lihat Semua</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {nextEvents.map((event) => (
              <Card key={event.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                          {event.type}
                        </Badge>
                        {event.registrationRequired && (
                          <Badge variant="outline" className="border-red-500 text-red-600">
                            Perlu Registrasi
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                        {event.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600 mb-4">
                        {event.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="space-y-2 pt-4 border-t">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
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
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4 text-orange-500" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
              <Link to="/events" className="flex items-center space-x-2">
                <span>Lihat Semua Acara</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Bergabunglah dengan Keluarga Besar Flobamora
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Mari bersama-sama membangun Indonesia Timur yang lebih kuat dan berdaya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-full">
              <Link to="/members" className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Daftar Sekarang</span>
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-full">
              <Link to="/forum" className="flex items-center space-x-2">
                <span>Gabung Forum</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;