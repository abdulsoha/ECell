import React, { useEffect, useRef, useState } from 'react';
import { Target, Users, Lightbulb, TrendingUp } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Mission Driven',
      description: 'To cultivate an entrepreneurial mindset and create a thriving startup ecosystem within the IIT community.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Community Focus',
      description: 'Building a network of like-minded innovators, mentors, and industry experts to support your journey.'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovation Hub',
      description: 'Providing resources, workshops, and platforms to transform your innovative ideas into reality.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Growth Catalyst',
      description: 'Accelerating startup growth through mentorship, funding opportunities, and industry connections.'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About E-Cell IIT
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We are the official Entrepreneurship Cell of IIT, dedicated to fostering 
            innovation and entrepreneurship among students and the broader community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-orange-500 rounded-lg flex items-center justify-center text-white mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className={`bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-12 text-white transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Our Vision
            </h3>
            <p className="text-xl md:text-2xl leading-relaxed mb-8">
              To be the leading catalyst for entrepreneurial excellence, creating 
              a sustainable ecosystem where innovative ideas flourish and transform 
              into impactful ventures that shape the future.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">2019</div>
                <div className="text-blue-200">Established</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">1000+</div>
                <div className="text-blue-200">Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">25+</div>
                <div className="text-blue-200">Events/Year</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;