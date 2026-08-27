import PillarsSection from '../components/PillarsSection';

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Pratham-Styled About Us Hero Section */}
        <section className="mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 mb-10">
            About Us
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Column: Photo Card */}
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-100 group">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
                alt="Vishwa Gnani Learning Program"
                className="w-full h-[320px] md:h-[380px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
            </div>

            {/* Right Column: About Content */}
            <div className="space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
              <p>
                <strong className="text-gray-900">Vishwa Gnani Trust</strong> is a grassroots organization dedicated to improving education quality and vocational opportunities across India. Inspired by pioneering work in community learning, our mission centers on a foundational goal: <em className="font-semibold text-amber-700">"Every Child in School and Learning Well."</em>
              </p>
              <p>
                From rural hamlets to urban centers, our journey focuses on scalable learning solutions—ranging from foundational literacy and numeracy to youth skilling and digital empowerment.
              </p>
              <p>
                We reach thousands of children and youth annually through direct community interventions and collaborative partnerships with local institutions and state governments.
              </p>
              
              <div className="pt-2">
                <a
                  href="#objectives"
                  className="inline-flex items-center text-amber-600 font-bold hover:text-amber-700 text-lg transition-colors"
                >
                  Read More <span className="ml-1">›</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Objectives & Governance Section */}
        <div id="objectives">
          <PillarsSection />
        </div>

      </div>
    </div>
  );
}