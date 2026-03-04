import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, BookOpen, Phone, Mail, MapPin, Users, Award, Building2 } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header with Flag Banner */}
      <div className="relative h-48 overflow-hidden">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1761282553948-iMX2YfPcKCT25MpFXz7yJAazIZSJHL.jpg"
          alt="علم السودان"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/70" />
        <div className="container mx-auto px-4 h-full flex items-center justify-center relative z-10">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-2xl mb-2">
              بوابة القبول للجامعات السودانية
            </h1>
            <p className="text-xl md:text-2xl text-white drop-shadow-lg font-semibold">المبرمج عبدالمنعم عزالدين</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#0066CC] text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6 text-sm md:text-base">
              <Link href="/" className="hover:bg-white/10 px-4 py-2 rounded transition-colors font-semibold">
                الرئيسية
              </Link>
              <Link href="#universities" className="hover:bg-white/10 px-4 py-2 rounded transition-colors">
                الجامعات
              </Link>
              <Link href="#specializations" className="hover:bg-white/10 px-4 py-2 rounded transition-colors">
                التخصصات
              </Link>
              <Link href="#contact" className="hover:bg-white/10 px-4 py-2 rounded transition-colors">
                التواصل
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Specializations */}
      <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#D21034] mb-4">خدمات التقديم للجامعات السودانية</h2>
            <div className="w-32 h-1 bg-[#007229] mx-auto mb-6" />
            <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              نساعدك في اختيار الجامعة والتخصص المناسب لمستقبلك الأكاديمي
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <Card className="border-4 border-[#0066CC] hover:shadow-2xl transition-shadow">
              <CardContent className="p-8 text-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1761282580737-18YGIPPHNdEfD6gNxnTMeCR5dVYMqO.jpg"
                  alt="التخصصات الأدبية والعلمية"
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h3 className="text-3xl font-bold text-[#D21034] mb-4">التخصصات المتاحة</h3>
                <div className="space-y-3 text-right">
                  <div className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                    <BookOpen className="w-6 h-6 text-[#007229]" />
                    <span className="text-lg font-semibold">التخصصات العلمية</span>
                  </div>
                  <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
                    <BookOpen className="w-6 h-6 text-[#0066CC]" />
                    <span className="text-lg font-semibold">التخصصات الأدبية</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-4 border-[#007229] hover:shadow-2xl transition-shadow">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold text-[#007229] mb-6 text-center">معلومات التواصل</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-lg">
                    <Phone className="w-8 h-8 text-[#0066CC]" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">رقم الهاتف</p>
                      <p className="text-2xl font-bold text-gray-900" dir="ltr">
                        0900337318
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-green-50 p-4 rounded-lg">
                    <Mail className="w-8 h-8 text-[#007229]" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">البريد الإلكتروني</p>
                      <p className="text-lg font-semibold text-gray-900">admission@ezzeldin.sd</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-red-50 p-4 rounded-lg">
                    <MapPin className="w-8 h-8 text-[#D21034]" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الموقع</p>
                      <p className="text-lg font-semibold text-gray-900">الخرطوم، السودان</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-[#0066CC] hover:bg-[#0052A3] text-white text-xl py-6">
                  <Phone className="ml-2" />
                  اتصل الآن
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Universities Section */}
      <section id="universities" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#D21034] mb-4">الجامعات السودانية</h2>
            <div className="w-32 h-1 bg-[#007229] mx-auto mb-6" />
            <p className="text-xl text-gray-700">اختر الجامعة المناسبة لك من بين أفضل الجامعات السودانية</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {universities.map((university, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-[#0066CC] overflow-hidden"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={university.image || "/placeholder.svg"}
                    alt={university.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 right-4 left-4">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">{university.name}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <MapPin className="w-5 h-5" />
                    <span>{university.location}</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{university.description}</p>
                  <div className="flex items-center gap-2 text-[#0066CC] font-semibold mb-4">
                    <GraduationCap className="w-5 h-5" />
                    <span>{university.faculties} كلية</span>
                  </div>
                  <Button className="w-full bg-[#007229] hover:bg-[#005A1F] text-white">التقديم الآن</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section id="specializations" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#D21034] mb-4">التخصصات المتاحة</h2>
            <div className="w-32 h-1 bg-[#007229] mx-auto mb-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Scientific Specializations */}
            <Card className="border-4 border-[#007229]">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#007229] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#007229]">التخصصات العلمية</h3>
                </div>
                <div className="space-y-3">
                  {scientificSpecializations.map((spec, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                    >
                      <Award className="w-5 h-5 text-[#007229]" />
                      <span className="text-lg font-semibold text-gray-800">{spec}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Literary Specializations */}
            <Card className="border-4 border-[#0066CC]">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#0066CC] flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#0066CC]">التخصصات الأدبية</h3>
                </div>
                <div className="space-y-3">
                  {literarySpecializations.map((spec, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Award className="w-5 h-5 text-[#0066CC]" />
                      <span className="text-lg font-semibold text-gray-800">{spec}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#0066CC] text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <Building2 className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">30+</div>
              <div className="text-xl">جامعة سودانية</div>
            </div>
            <div>
              <GraduationCap className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">200+</div>
              <div className="text-xl">تخصص متاح</div>
            </div>
            <div>
              <Users className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">5000+</div>
              <div className="text-xl">طالب مقبول</div>
            </div>
            <div>
              <Award className="w-16 h-16 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl">دعم كامل</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-[#D21034] mb-4">استمارة التقديم</h2>
              <div className="w-32 h-1 bg-[#007229] mx-auto mb-6" />
              <p className="text-xl text-gray-700">املأ البيانات التالية للتقديم في الجامعة المناسبة</p>
            </div>

            <Card className="border-4 border-[#0066CC] shadow-2xl">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">الاسم الكامل</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg"
                        placeholder="0900337318"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg"
                        placeholder="example@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">نوع الشهادة</label>
                      <select className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg">
                        <option>اختر نوع الشهادة</option>
                        <option>الشهادة السودانية - علمي</option>
                        <option>الشهادة السودانية - أدبي</option>
                        <option>شهادة أجنبية معادلة</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">الجامعة المفضلة</label>
                      <select className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg">
                        <option>اختر الجامعة</option>
                        {universities.map((uni, index) => (
                          <option key={index}>{uni.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-lg font-bold text-gray-900 mb-2">التخصص المطلوب</label>
                      <select className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors text-lg">
                        <option>اختر التخصص</option>
                        <optgroup label="التخصصات العلمية">
                          {scientificSpecializations.map((spec, index) => (
                            <option key={index}>{spec}</option>
                          ))}
                        </optgroup>
                        <optgroup label="التخصصات الأدبية">
                          {literarySpecializations.map((spec, index) => (
                            <option key={index}>{spec}</option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-lg font-bold text-gray-900 mb-2">ملاحظات إضافية</label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-[#0066CC] focus:outline-none transition-colors resize-none text-lg"
                      placeholder="أي معلومات إضافية تود إضافتها..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#007229] hover:bg-[#005A1F] text-white text-xl py-6"
                  >
                    <GraduationCap className="ml-2 w-6 h-6" />
                    إرسال طلب التقديم
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <Card className="text-center border-2 border-[#0066CC] hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Phone className="w-12 h-12 mx-auto mb-3 text-[#0066CC]" />
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">اتصل بنا</h3>
                  <p className="text-2xl font-bold text-[#0066CC]" dir="ltr">
                    0900337318
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center border-2 border-[#007229] hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Mail className="w-12 h-12 mx-auto mb-3 text-[#007229]" />
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">البريد الإلكتروني</h3>
                  <p className="text-lg text-gray-700">admission@ezzeldin.sd</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2 border-[#D21034] hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <MapPin className="w-12 h-12 mx-auto mb-3 text-[#D21034]" />
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">الموقع</h3>
                  <p className="text-lg text-gray-700">الخرطوم، السودان</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-l from-[#007229] via-[#0066CC] to-[#D21034] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-3">بوابة القبول للجامعات السودانية</h3>
            <p className="text-xl mb-2">المبرمج عبدالمنعم عزالدين</p>
            <p className="text-lg mb-4" dir="ltr">
              0900337318
            </p>
            <div className="w-24 h-1 bg-white mx-auto mb-4" />
            <p className="text-base">جميع الحقوق محفوظة © 2025</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

const universities = [
  {
    name: "جامعة الخرطوم",
    location: "الخرطوم",
    description: "أعرق الجامعات السودانية وأقدمها، تأسست عام 1902م وتضم نخبة من الكليات العلمية والأدبية",
    faculties: 18,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A0%D9%A4%D9%A3_Google-zL3pu7jkL5wlICVujqPvoMTsPzXErs.jpg",
  },
  {
    name: "جامعة أم درمان الإسلامية",
    location: "أم درمان",
    description: "جامعة إسلامية عريقة تجمع بين العلوم الشرعية والعلوم الحديثة في بيئة أكاديمية متميزة",
    faculties: 15,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A1%D9%A8%D9%A0%D9%A5%D9%A5%D9%A3_Google-1xkAvgaufikaYloMOOVxWssJDLGCws.jpg",
  },
  {
    name: "جامعة السودان للعلوم والتكنولوجيا",
    location: "الخرطوم",
    description: "جامعة متخصصة في العلوم التطبيقية والتكنولوجيا مع تركيز على الهندسة والعلوم الحديثة",
    faculties: 20,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1761754146741-McteSpoyscfJtOdNm9eeAS1ZDPVHBW.jpg",
  },
  {
    name: "جامعة النيلين",
    location: "الخرطوم",
    description: "جامعة حديثة تقدم برامج أكاديمية متنوعة في مختلف التخصصات العلمية والإنسانية",
    faculties: 16,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A1%D9%A8%D9%A0%D9%A6%D9%A0%D9%A7_Google-MKEedP3TLg9DVVg967VQV6pvCdPL4n.jpg",
  },
  {
    name: "جامعة الجزيرة",
    location: "ود مدني",
    description: "جامعة إقليمية رائدة تخدم ولاية الجزيرة وتقدم تعليماً عالي الجودة في مختلف المجالات",
    faculties: 14,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A2%D9%A0%D9%A4_Facebook-BaqIJbTsCx3frztTal2sj0dKC3bC5P.jpg",
  },
  {
    name: "جامعة بحري",
    location: "بحري",
    description: "جامعة متطورة تقع في مدينة بحري وتوفر بيئة تعليمية حديثة ومتكاملة",
    faculties: 12,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A2%D9%A2%D9%A5_Facebook-8QF42YWNQeBM4jMKgicttTCs1dr01q.jpg",
  },
  {
    name: "جامعة القرآن الكريم والعلوم الإسلامية",
    location: "أم درمان",
    description: "جامعة متخصصة في علوم القرآن والدراسات الإسلامية مع برامج أكاديمية متميزة",
    faculties: 10,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A0%D9%A4%D9%A3_Google-zL3pu7jkL5wlICVujqPvoMTsPzXErs.jpg",
  },
  {
    name: "جامعة الأحفاد للبنات",
    location: "أم درمان",
    description: "أول جامعة للبنات في السودان، تقدم تعليماً متميزاً في بيئة أكاديمية داعمة",
    faculties: 11,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A2%D9%A0%D9%A4_Facebook-BaqIJbTsCx3frztTal2sj0dKC3bC5P.jpg",
  },
  {
    name: "جامعة شندي",
    location: "شندي",
    description: "جامعة إقليمية تخدم الولاية الشمالية وتوفر فرص تعليمية متنوعة",
    faculties: 13,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_%D9%A2%D9%A0%D9%A2%D9%A5%D9%A1%D9%A0%D9%A2%D9%A9_%D9%A0%D9%A8%D9%A3%D9%A2%D9%A2%D9%A5_Facebook-8QF42YWNQeBM4jMKgicttTCs1dr01q.jpg",
  },
]

const scientificSpecializations = [
  "الطب البشري",
  "طب الأسنان",
  "الصيدلة",
  "الهندسة المعمارية",
  "الهندسة المدنية",
  "الهندسة الكهربائية",
  "هندسة الحاسوب",
  "هندسة البترول",
  "الهندسة الميكانيكية",
  "علوم الحاسوب",
  "تقنية المعلومات",
  "الفيزياء",
  "الكيمياء",
  "الرياضيات",
  "الأحياء",
  "الجيولوجيا",
  "الزراعة",
  "الطب البيطري",
  "علوم المختبرات الطبية",
  "التمريض",
]

const literarySpecializations = [
  "القانون",
  "الشريعة والقانون",
  "إدارة الأعمال",
  "المحاسبة",
  "الاقتصاد",
  "العلوم السياسية",
  "العلاقات الدولية",
  "الإعلام والصحافة",
  "اللغة العربية",
  "اللغة الإنجليزية",
  "الترجمة",
  "التاريخ",
  "الجغرافيا",
  "علم الاجتماع",
  "علم النفس",
  "الخدمة الاجتماعية",
  "التربية",
  "الدراسات الإسلامية",
  "الفنون الجميلة",
  "السياحة والفنادق",
]
