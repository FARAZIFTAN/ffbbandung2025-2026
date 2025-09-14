import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Search, MapPin, Briefcase, Award, Mail, Filter } from 'lucide-react';
import { memberDirectory } from '../data/mock';

const MembersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  const regions = ['Semua', ...new Set(memberDirectory.map(member => member.origin))];

  const filteredMembers = memberDirectory.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === '' || selectedRegion === 'Semua' || 
                         member.origin === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Direktori{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Anggota
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Temui para tokoh dan anggota inspiratif dari berbagai daerah Indonesia Timur 
              yang berperan aktif dalam memajukan komunitas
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
                placeholder="Cari anggota..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-gray-300 focus:border-orange-500 focus:ring-orange-500"
              />
            </div>

            {/* Region Filter */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-gray-700 font-medium">Filter daerah:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {regions.map((region) => (
                  <Button
                    key={region}
                    variant={selectedRegion === region || (selectedRegion === '' && region === 'Semua') ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRegion(region === 'Semua' ? '' : region)}
                    className={`${
                      selectedRegion === region || (selectedRegion === '' && region === 'Semua')
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                        : 'border-orange-500 text-orange-600 hover:bg-orange-50'
                    }`}
                  >
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Members Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredMembers.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Anggota tidak ditemukan</h3>
              <p className="text-gray-500">Coba gunakan kata kunci yang berbeda atau ubah filter daerah</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-gray-600">
                  Menampilkan {filteredMembers.length} anggota
                  {searchTerm && ` untuk "${searchTerm}"`}
                  {selectedRegion && ` dari daerah "${selectedRegion}"`}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredMembers.map((member) => (
                  <Card key={member.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                    <CardHeader className="text-center">
                      <Avatar className="w-24 h-24 mx-auto mb-4">
                        <AvatarImage src={member.image} alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-lg">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <CardTitle className="text-xl font-bold text-gray-900 mb-2">
                        {member.name}
                      </CardTitle>
                      
                      <div className="space-y-2 mb-4">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                          {member.position}
                        </Badge>
                        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                          <MapPin className="h-3 w-3" />
                          <span>{member.origin}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                          <Briefcase className="h-3 w-3" />
                          <span>{member.profession}</span>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <CardDescription className="text-gray-600 text-center mb-4 leading-relaxed">
                        {member.bio}
                      </CardDescription>
                      
                      {/* Achievements */}
                      {member.achievements && member.achievements.length > 0 && (
                        <div className="mb-4">
                          <div className="flex items-center space-x-2 mb-2">
                            <Award className="h-4 w-4 text-orange-500" />
                            <span className="text-sm font-medium text-gray-700">Pencapaian:</span>
                          </div>
                          <div className="space-y-1">
                            {member.achievements.map((achievement, index) => (
                              <div key={index} className="text-xs text-gray-600 bg-gray-50 rounded px-2 py-1">
                                {achievement}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Contact */}
                      <div className="text-center pt-4 border-t">
                        <Button variant="outline" size="sm" className="border-orange-500 text-orange-600 hover:bg-orange-50">
                          <Mail className="h-3 w-3 mr-2" />
                          Hubungi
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

      {/* Join Community CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ingin Bergabung dengan Para Tokoh Inspiratif?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Jadilah bagian dari komunitas dan berkontribusi untuk kemajuan Indonesia Timur
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-full">
              Daftar Sebagai Anggota
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-full">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </div>
      </section>

      {/* Membership Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Keuntungan Menjadi Anggota
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Berbagai manfaat dan kesempatan menanti Anda sebagai bagian dari komunitas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Networking Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Bangun jaringan profesional dengan para tokoh dan pengusaha sukses dari Indonesia Timur.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Peluang Karir</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Akses informasi lowongan kerja, peluang bisnis, dan program pengembangan karir.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="mx-auto bg-gradient-to-r from-red-500 to-pink-600 p-3 rounded-full w-fit mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Kegiatan Eksklusif</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  Ikut serta dalam acara, workshop, dan kegiatan khusus untuk anggota komunitas.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MembersPage;