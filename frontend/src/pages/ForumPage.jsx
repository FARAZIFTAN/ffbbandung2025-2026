import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { Search, MessageSquare, Heart, Clock, Plus, Filter } from 'lucide-react';
import { forumPosts } from '../data/mock';

const ForumPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [showNewPostForm, setShowNewPostForm] = useState(false);

  const categories = ['Semua', ...new Set(forumPosts.map(post => post.category))];

  const filteredPosts = forumPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === '' || selectedCategory === 'Semua' || 
                           post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleNewPost = () => {
    if (newPost.title.trim() && newPost.content.trim()) {
      // Mock functionality - in real app, this would submit to backend
      alert('Post berhasil dibuat!');
      setNewPost({ title: '', content: '' });
      setShowNewPostForm(false);
    } else {
      alert('Mohon isi judul dan konten post');
    }
  };

  const handleLike = (postId) => {
    // Mock functionality
    alert(`Post ${postId} telah dilike!`);
  };

  const handleReply = (postId) => {
    // Mock functionality
    alert(`Membuka reply untuk post ${postId}`);
  };

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Forum{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Diskusi
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Ruang diskusi dan berbagi untuk seluruh anggota komunitas Flobamora. 
              Mari bertukar pikiran dan pengalaman!
            </p>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Cari diskusi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>

            {/* Category Filter & New Post Button */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700 font-medium">Kategori:</span>
              </div>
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
              <Button 
                onClick={() => setShowNewPostForm(!showNewPostForm)}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Buat Post Baru
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* New Post Form */}
      {showNewPostForm && (
        <section className="py-6 bg-orange-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Buat Diskusi Baru</CardTitle>
                <CardDescription className="text-gray-600">
                  Bagikan topik atau pertanyaan yang ingin Anda diskusikan dengan komunitas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Judul diskusi..."
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                />
                <Textarea
                  placeholder="Tulis konten diskusi Anda di sini..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  rows={4}
                  className="border-gray-300 focus:border-orange-500 focus:ring-orange-500"
                />
                <div className="flex justify-end space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowNewPostForm(false)}
                    className="border-gray-300 text-gray-600 hover:bg-gray-50"
                  >
                    Batal
                  </Button>
                  <Button 
                    onClick={handleNewPost}
                    className="bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700"
                  >
                    Posting
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Forum Posts */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <MessageSquare className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada diskusi ditemukan</h3>
              <p className="text-gray-500">Coba gunakan kata kunci yang berbeda atau buat diskusi baru</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-gray-600">
                  Menampilkan {filteredPosts.length} diskusi
                  {searchTerm && ` untuk "${searchTerm}"`}
                  {selectedCategory && ` dalam kategori "${selectedCategory}"`}
                </p>
              </div>

              <div className="space-y-6">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardContent className="p-6">
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4 flex-1">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={post.authorAvatar} alt={post.author} />
                            <AvatarFallback className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
                              {post.author.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="font-semibold text-gray-900">{post.author}</h3>
                              <Badge variant="secondary" className="bg-orange-100 text-orange-700 text-xs">
                                {post.category}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                              <Clock className="h-3 w-3" />
                              <span>{new Date(post.date).toLocaleDateString('id-ID')}</span>
                            </div>
                            <h2 className="text-lg font-bold text-gray-900 mb-3">
                              {post.title}
                            </h2>
                            <p className="text-gray-600 leading-relaxed">
                              {post.content}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Post Actions */}
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-6">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLike(post.id)}
                            className="text-gray-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Heart className="h-4 w-4 mr-2" />
                            <span>{post.likes}</span>
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleReply(post.id)}
                            className="text-gray-500 hover:text-orange-600 hover:bg-orange-50"
                          >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            <span>{post.replies} Balasan</span>
                          </Button>
                        </div>

                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleReply(post.id)}
                          className="border-orange-500 text-orange-600 hover:bg-orange-50"
                        >
                          Balas
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Panduan Diskusi
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Agar diskusi tetap kondusif dan bermanfaat untuk semua, mari ikuti panduan berikut
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <MessageSquare className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Saling Menghormati</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Hormati pendapat dan pandangan yang berbeda. Gunakan bahasa yang sopan dan konstruktif.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Search className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Topik Relevan</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Pastikan topik diskusi sesuai dengan tema komunitas dan bermanfaat untuk anggota lain.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-red-500 to-pink-600 p-3 rounded-full w-fit mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Berbagi Positif</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Bagikan informasi, pengalaman, dan pengetahuan yang dapat bermanfaat untuk kemajuan bersama.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Join Forum CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Bergabunglah dalam Diskusi
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Suara Anda penting! Mari berbagi ide dan pengalaman untuk memajukan Indonesia Timur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-full"
              onClick={() => setShowNewPostForm(true)}
            >
              <Plus className="h-5 w-5 mr-2" />
              Mulai Diskusi Baru
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-full">
              <MessageSquare className="h-5 w-5 mr-2" />
              Lihat Semua Diskusi
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ForumPage;