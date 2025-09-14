import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { newsArticles } from '../data/mock';

const NewsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['Semua', ...new Set(newsArticles.map(article => article.category))];

  const filteredArticles = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'Semua' || 
                           article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Berita &{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Artikel
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Informasi terkini tentang kegiatan, perkembangan, dan pencapaian Komunitas Flobamora
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Cari artikel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category || (selectedCategory === '' && category === 'Semua') ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category === 'Semua' ? '' : category)}
                  className={`${
                    selectedCategory === category || (selectedCategory === '' && category === 'Semua')
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                      : 'border-orange-500 text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Artikel tidak ditemukan</h3>
              <p className="text-gray-500">Coba gunakan kata kunci yang berbeda atau ubah filter kategori</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-gray-600">
                  Menampilkan {filteredArticles.length} artikel
                  {searchTerm && ` untuk "${searchTerm}"`}
                  {selectedCategory && ` dalam kategori "${selectedCategory}"`}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article) => (
                  <Card key={article.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer bg-white">
                    <Link to={`/news/${article.id}`}>
                      <div className="aspect-video overflow-hidden rounded-t-lg">
                        <img 
                          src={article.image} 
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardHeader>
                        <div className="flex items-center justify-between mb-3">
                          <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                            {article.category}
                          </Badge>
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(article.date).toLocaleDateString('id-ID')}</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                          {article.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 leading-relaxed mb-4">
                          {article.excerpt}
                        </CardDescription>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <User className="h-3 w-3" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-orange-600 text-sm font-medium group-hover:text-orange-700">
                            <span>Baca Selengkapnya</span>
                            <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </CardHeader>
                    </Link>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Jangan Lewatkan Berita Terbaru
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Dapatkan update terbaru tentang kegiatan dan perkembangan komunitas langsung di email Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Masukkan email Anda"
              className="flex-1 bg-white border-white text-gray-900 placeholder-gray-500"
            />
            <Button className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8">
              Berlangganan
            </Button>
          </div>
          <p className="text-orange-100 text-sm mt-4">
            Kami menghormati privasi Anda. Tidak ada spam, hanya update berkualitas.
          </p>
        </div>
      </section>
    </div>
  );
};

export default NewsPage;