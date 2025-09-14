import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Copy } from 'lucide-react';
import { newsArticles } from '../data/mock';

const NewsDetailPage = () => {
  const { id } = useParams();
  const article = newsArticles.find(article => article.id === parseInt(id));

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Artikel tidak ditemukan</h1>
          <Link to="/news">
            <Button className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
              Kembali ke Berita
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = newsArticles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const handleShare = (platform) => {
    const url = window.location.href;
    const title = article.title;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/share?url=${url}&text=${title}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('Link berhasil disalin!');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen py-20">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link to="/news">
          <Button variant="ghost" className="text-orange-600 hover:text-orange-700 hover:bg-orange-50">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Berita
          </Button>
        </Link>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Badge variant="secondary" className="bg-orange-100 text-orange-700">
              {article.category}
            </Badge>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>{new Date(article.date).toLocaleDateString('id-ID', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            {article.title}
          </h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gray-600">
              <User className="h-4 w-4" />
              <span>Oleh {article.author}</span>
            </div>
            
            {/* Share Buttons */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500 mr-2">Bagikan:</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleShare('facebook')}
                className="text-blue-600 hover:bg-blue-50"
              >
                <Facebook className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleShare('twitter')}
                className="text-blue-400 hover:bg-blue-50"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleShare('copy')}
                className="text-gray-600 hover:bg-gray-50"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            {article.excerpt}
          </p>
          
          <div className="text-gray-700 leading-relaxed space-y-6">
            {article.content.split('\n').map((paragraph, index) => (
              <p key={index} className="text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
            
            {/* Additional content for demo */}
            <p className="text-lg leading-relaxed">
              Acara ini juga menampilkan berbagai stan pameran yang menampilkan produk-produk UMKM 
              dari Indonesia Timur, mulai dari kerajinan tangan, tenun tradisional, hingga kuliner 
              khas daerah. Para pengunjung dapat berinteraksi langsung dengan para pelaku usaha 
              dan mempelajari lebih dalam tentang kekayaan budaya Indonesia Timur.
            </p>
            
            <p className="text-lg leading-relaxed">
              "Kami berharap melalui acara seperti ini, masyarakat umum dapat lebih mengenal dan 
              mengapresiasi kekayaan budaya Indonesia Timur," ujar salah satu panitia acara. 
              "Selain itu, acara ini juga menjadi wadah untuk mempererat tali silaturahmi 
              antar sesama anak bangsa."
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="border-t pt-6 mb-12">
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-500 mr-2">Tags:</span>
            <Badge variant="outline" className="border-orange-500 text-orange-600">
              {article.category}
            </Badge>
            <Badge variant="outline" className="border-orange-500 text-orange-600">
              Komunitas
            </Badge>
            <Badge variant="outline" className="border-orange-500 text-orange-600">
              Indonesia Timur
            </Badge>
            <Badge variant="outline" className="border-orange-500 text-orange-600">
              Budaya
            </Badge>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Artikel Terkait
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((relatedArticle) => (
                <Card key={relatedArticle.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                  <Link to={`/news/${relatedArticle.id}`}>
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img 
                        src={relatedArticle.image} 
                        alt={relatedArticle.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                          {relatedArticle.category}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {new Date(relatedArticle.date).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {relatedArticle.excerpt.slice(0, 100)}...
                      </p>
                    </CardHeader>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default NewsDetailPage;