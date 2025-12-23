import SocialLinks from './SocialLinks'

export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-cream/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Photo */}
          <div className="md:col-span-1 flex justify-center md:justify-start">
            <div className="relative">
              {/* Circle photo placeholder */}
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-brand-charcoal to-brand-mid flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                {/* Replace this div with an actual image:
                    <img src="/photo.jpg" alt="Pesanteur" className="w-full h-full object-cover" />
                */}
                <span className="text-brand-cream/50 text-sm text-center px-4">
                  Photo<br />placeholder
                </span>
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-2 border-2 border-brand-orange/20 rounded-full" />
            </div>
          </div>
          
          {/* Content */}
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl text-brand-charcoal mb-6">
              About
            </h2>
            
            <div className="space-y-4 text-brand-mid leading-relaxed">
              <p>
                I'm a PGY-5 radiology resident based out of Brooklyn, NY. By day, I'm refining 
                my ability to read images with my attending mentors. By night, I'm learning and 
                discussing Health AI and building tools to optimize the lives of healthcare providers.
              </p>
              
              <p>
                I created <span className="text-brand-orange font-medium">pesanteur</span> as an 
                internet identity when I was 16—a name that means "gravity" in French. That 
                philosophy of working with forces rather than against them has stayed with me. 
                Now I apply it to building: work with the constraints of medicine, not around them. 
                Make things with substance. Ship what actually helps.
              </p>
              
              <p>
                Through <span className="font-medium text-brand-charcoal">PesanteurAI</span>, I 
                create educational content on health AI for healthcare providers and the general 
                public. Through <span className="font-medium text-brand-charcoal">bypesanteur</span>, 
                I build the tools myself—starting with research workflows and study aids, with more 
                to come.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="mt-8">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
