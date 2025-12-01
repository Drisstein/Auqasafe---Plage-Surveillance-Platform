import { Logo } from './Logo';
import { Button } from './ui/button';
import { 
  Waves, 
  Shield, 
  AlertTriangle, 
  Users, 
  MapPin, 
  Eye,
  Clock,
  Activity,
  ArrowRight,
  CheckCircle,
  Map
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RealBeachMap } from './RealBeachMap';
import { useState } from 'react';

interface LandingPageProps {
  onEnterDashboard: () => void;
}

export function LandingPage({ onEnterDashboard }: LandingPageProps) {
  const [showRealMaps, setShowRealMaps] = useState(false);
  
  const teamMembers = [
    {
      name: 'Amadou Diallo',
      role: 'Directeur de Surveillance',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
      name: 'Fatou Sène',
      role: 'Chef des Opérations',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    },
    {
      name: 'Ibrahima Ndiaye',
      role: 'Coordinateur Technique',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
    },
    {
      name: 'Awa Sarr',
      role: 'Responsable Formation',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    },
  ];

  const beaches = [
    {
      name: 'Plage de Yoff',
      location: 'Dakar',
      image: 'https://images.unsplash.com/photo-1713289590453-774a2fb3191b?w=800',
      latitude: 14.7519,
      longitude: -17.4867,
    },
    {
      name: 'Plage de Ngor',
      location: 'Dakar',
      image: 'https://images.unsplash.com/photo-1548758227-3b7bca568c48?w=800',
      latitude: 14.7500,
      longitude: -17.5167,
    },
    {
      name: 'Plage de Saly',
      location: 'Mbour',
      image: 'https://images.unsplash.com/photo-1709263300564-f6a07dce2db6?w=800',
      latitude: 14.4500,
      longitude: -17.0000,
    },
    {
      name: 'Plage de Kayar',
      location: 'Thiès',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
      latitude: 14.9167,
      longitude: -17.1167,
    },
    {
      name: 'Plage de Bargny',
      location: 'Rufisque',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      latitude: 14.6833,
      longitude: -17.2667,
    },
    {
      name: 'Plage de Toubab Dialaw',
      location: 'Rufisque',
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800',
      latitude: 14.6167,
      longitude: -17.1833,
    },
  ];

  const features = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Surveillance en Temps Réel',
      description: 'Monitoring continu des zones de baignade avec localisation GPS',
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: 'Système d\'Alerte Rapide',
      description: 'Notifications instantanées en cas de danger ou situation d\'urgence',
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Analyse des Conditions',
      description: 'Évaluation des courants, marées et conditions météorologiques',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Coordination d\'Équipe',
      description: 'Communication fluide entre tous les maîtres-nageurs',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 opacity-90" />
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1548758227-3b7bca568c48?w=1200"
            alt="Beach"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative container mx-auto px-4 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-16">
            <Logo className="text-white" size="lg" />
            <Button 
              onClick={onEnterDashboard}
              className="bg-white text-blue-600 hover:bg-blue-50"
            >
              Accéder au Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Hero Content */}
          <div className="text-center max-w-4xl mx-auto py-20">
            <div className="mb-8">
              <Logo size="lg" className="justify-center mb-6" />
            </div>
            <h1 className="text-white mb-6 text-5xl md:text-6xl">
              Sauver des vies avant qu'il ne soit trop tard !
            </h1>
            <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">
              Plateforme innovante de surveillance des plages du Sénégal pour garantir 
              la sécurité des baigneurs et coordonner les équipes de sauvetage.
            </p>
            <Button 
              onClick={onEnterDashboard}
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
            >
              <Shield className="w-5 h-5 mr-2" />
              Accéder au Système de Surveillance
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f8fafc"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">Une Plateforme Complète</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            AQUASAFE offre tous les outils nécessaires pour une surveillance efficace 
            et une réponse rapide aux situations d'urgence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Project Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6">
                À Propos du Projet
              </div>
              <h2 className="text-slate-900 mb-6">
                AQUASAFE : Une Vision Pour la Sécurité Maritime
              </h2>
              <div className="space-y-4 text-slate-600 text-lg">
                <p>
                  AQUASAFE est née d'une mission claire : réduire drastiquement les accidents 
                  de baignade sur les côtes sénégalaises grâce à la technologie et la coordination.
                </p>
                <p>
                  Notre plateforme connecte en temps réel tous les acteurs de la surveillance 
                  des plages, du dashboard central aux maîtres-nageurs sur le terrain, 
                  permettant une réaction immédiate face aux dangers.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-slate-900">Surveillance 24/7</p>
                    <p className="text-slate-600 text-sm">Monitoring continu</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-slate-900">Réponse Rapide</p>
                    <p className="text-slate-600 text-sm">Intervention immédiate</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-slate-900">Technologie Avancée</p>
                    <p className="text-slate-600 text-sm">Outils innovants</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-slate-900">Formation Continue</p>
                    <p className="text-slate-600 text-sm">Équipes qualifiées</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709263300564-f6a07dce2db6?w=800"
                  alt="Beach surveillance"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-slate-900">100%</p>
                    <p className="text-slate-600 text-sm">Zones Sécurisées</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beaches Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">Plages Surveillées</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-6">
            AQUASAFE assure la surveillance de nombreuses plages à travers le Sénégal
          </p>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setShowRealMaps(false)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                !showRealMaps 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              Vue Photos
            </button>
            <button
              onClick={() => setShowRealMaps(true)}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                showRealMaps 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
              }`}
            >
              <Map className="w-4 h-4" />
              Cartes Réelles
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beaches.map((beach, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
            >
              <div className="aspect-video overflow-hidden relative">
                {showRealMaps ? (
                  <RealBeachMap
                    latitude={beach.latitude}
                    longitude={beach.longitude}
                    name={beach.name}
                    compact
                  />
                ) : (
                  <>
                    <ImageWithFallback
                      src={beach.image}
                      alt={beach.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="mb-2">{beach.name}</h3>
                      <div className="flex items-center gap-2 text-white/90">
                        <MapPin className="w-4 h-4" />
                        <span>{beach.location}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
              {showRealMaps && (
                <div className="p-4 border-t">
                  <h3 className="text-slate-900 mb-1">{beach.name}</h3>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{beach.location}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-slate-900 mb-4">Notre Équipe</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Des professionnels dévoués à la sécurité maritime et au sauvetage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-slate-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-2xl p-12 text-center text-white">
          <Waves className="w-16 h-16 mx-auto mb-6 opacity-80" />
          <h2 className="mb-4">Prêt à Assurer la Sécurité ?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Accédez au système de surveillance complet et commencez à protéger les baigneurs dès maintenant.
          </p>
          <Button 
            onClick={onEnterDashboard}
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-6"
          >
            <Shield className="w-5 h-5 mr-2" />
            Accéder au Dashboard
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Logo className="mb-4" />
              <p className="text-slate-400">
                Sauver des vies avant qu'il ne soit trop tard !
              </p>
            </div>
            <div>
              <h4 className="mb-4">Contact</h4>
              <div className="space-y-2 text-slate-400">
                <p>Email: contact@aquasafe.sn</p>
                <p>Tél: +221 33 XXX XX XX</p>
                <p>Dakar, Sénégal</p>
              </div>
            </div>
            <div>
              <h4 className="mb-4">Urgence</h4>
              <div className="space-y-2 text-slate-400">
                <p>Ligne d'urgence: 1515</p>
                <p>Disponible 24/7</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 AQUASAFE. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}