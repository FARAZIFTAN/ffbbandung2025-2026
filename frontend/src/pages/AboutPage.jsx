import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Users, Target, Eye, Heart, Globe, BookOpen, Award, Calendar } from 'lucide-react';
import { communityInfo } from '../data/mock';

const AboutPage = () => {
  const achievements = [
    {
      year: "2018",
      title: "Pendirian Komunitas",
      description: "Komunitas Flobamora resmi didirikan dengan 50 anggota pendiri"
    },
    {
      year: "2019",
      title: "Festival Budaya Pertama",
      description: "Menyelenggarakan festival budaya pertama dengan 500 pengunjung"
    },
    {
      year: "2020",
      title: "Program Beasiswa",
      description: "Meluncurkan program beasiswa untuk mahasiswa Indonesia Timur"
    },
    {
      year: "2021",
      title: "Ekspansi Regional",
      description: "Membuka cabang di 5 kota besar Indonesia"
    },
    {
      year: "2022",
      title: "Kemitraan Strategis",
      description: "Menjalin kemitraan dengan universitas dan institusi pemerintah"
    },
    {
      year: "2023",
      title: "Penghargaan Komunitas",
      description: "Meraih penghargaan Komunitas Terbaik Indonesia"
    },
    {
      year: "2024",
      title: "1000+ Anggota",
      description: "Mencapai milestone 1000+ anggota aktif di seluruh Indonesia"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Tentang{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Flobamora
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              {communityInfo.description}
            </p>
          </div>
        </div>
      </section>

      {/* Community Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Sejarah Komunitas
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Komunitas Flobamora didirikan pada tahun {communityInfo.founded} oleh sekelompok putra-putri 
                Indonesia Timur yang merantau di Jakarta. Berawal dari keinginan untuk tetap terhubung 
                dengan akar budaya dan membangun solidaritas sesama anak bangsa dari Maluku, Papua, 
                dan Nusa Tenggara Timur.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Nama "Flobamora" sendiri merupakan akronim dari Flores, Bali, Sumba, Timor, dan Maluku - 
                yang mewakili keragaman daerah asal anggota komunitas. Seiring berjalannya waktu, 
                komunitas berkembang pesat dan kini memiliki lebih dari {communityInfo.members} anggota 
                aktif di seluruh Indonesia.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-orange-200 bg-orange-50">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600">{communityInfo.members}</div>
                    <div className="text-sm text-gray-600">Anggota Aktif</div>
                  </CardContent>
                </Card>
                <Card className="border-red-200 bg-red-50">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-red-600">{communityInfo.regions.length}</div>
                    <div className="text-sm text-gray-600">Daerah Terwakili</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop" 
                alt="Komunitas Flobamora"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
              <div className="grid grid-cols-3 gap-4">
                {communityInfo.regions.slice(0, 3).map((region, index) => (
                  <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800 text-center py-2">
                    {region}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Visi</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-lg text-gray-600 leading-relaxed">
                  {communityInfo.vision}
                </CardDescription>
              </CardContent>
            </Card>

            {/* Mission */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">Misi</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {communityInfo.mission.map((item, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-orange-100 p-1 rounded-full mt-1">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      </div>
                      <span className="text-gray-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Komunitas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Prinsip-prinsip yang menjadi landasan dalam setiap kegiatan dan program komunitas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-orange-50 to-red-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-orange-500 to-red-600 p-3 rounded-full w-fit mb-4">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Persaudaraan</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Membangun ikatan kekeluargaan yang kuat tanpa memandang perbedaan latar belakang, 
                  agama, atau status sosial.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-yellow-50 to-orange-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 p-3 rounded-full w-fit mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Kebinekaan</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Menghargai dan merayakan keragaman budaya, bahasa, dan tradisi dari berbagai 
                  daerah Indonesia Timur.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-gradient-to-br from-red-50 to-pink-50">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto bg-gradient-to-r from-red-500 to-pink-600 p-3 rounded-full w-fit mb-4">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">Pembelajaran</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-gray-600 leading-relaxed">
                  Berkomitmen untuk terus belajar, berkembang, dan berbagi pengetahuan untuk 
                  kemajuan bersama.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perjalanan Komunitas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Milestone penting dalam perjalanan Komunitas Flobamora dari tahun ke tahun
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-red-600 hidden md:block"></div>

            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col md:space-x-8`}>
                  <div className="flex-1 md:text-right">
                    <Card className={`border-0 shadow-lg ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <CardHeader>
                        <div className="flex items-center space-x-2 mb-2">
                          <Calendar className="h-4 w-4 text-orange-500" />
                          <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                            {achievement.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-bold text-gray-900">
                          {achievement.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600">
                          {achievement.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:block">
                    <div className="w-4 h-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>

                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;