import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Heart, Award, Users, ArrowRight, Sparkles } from 'lucide-react';

const stats = [
  { label: 'Happy Customers', value: '50,000+' },
  { label: 'Products Sold', value: '2,00,000+' },
  { label: 'Cities Delivered', value: '120+' },
  { label: 'Years of Craft', value: '8+' },
];

const values = [
  {
    icon: Target,
    title: 'Purposeful Design',
    description: 'Every shoe we make starts with a question: how can this help someone move better, further, faster?',
  },
  {
    icon: Heart,
    title: 'Made With Care',
    description: 'From material sourcing to final stitching, our team obsesses over quality at every single step.',
  },
  {
    icon: Award,
    title: 'Uncompromising Quality',
    description: 'We test every pair against real-world conditions before it ever reaches your doorstep.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'OFOWEN is built for the runners, the hustlers, the everyday walkers — our community shapes what we build next.',
  },
];

const About = () => {
  return (
    <div className="page-enter bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-hero overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 badge-black mb-6">
              <Sparkles size={14} /> Our Story
            </div>
            <h1 className="text-4xl lg:text-6xl font-black text-primary mb-6 tracking-tight">
              Walk Beyond <span className="text-gradient">Limits.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              OFOWEN was founded on a simple belief — footwear should never hold you back.
              We design premium shoes for people who refuse to stand still.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-8 text-center"
              >
                <p className="text-3xl lg:text-4xl font-black text-gradient mb-2">{stat.value}</p>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800"
                alt="OFOWEN craftsmanship"
                className="rounded-3xl shadow-card-hover w-full h-[400px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title mb-6">How It All Started</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                OFOWEN began in a small workshop with one goal — to build shoes that didn't force
                a trade-off between comfort and style. What started as a handful of prototypes
                shared with friends quickly grew into a brand trusted by thousands.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, we design across running, training, casual, and lifestyle categories,
                but our founding principle hasn't changed: every pair should help you go
                further than you thought possible.
              </p>
              <Link to="/shop" className="btn-purple inline-flex">
                Shop Our Collection <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="section-title mb-4">What We Stand For</h2>
            <p className="section-subtitle mx-auto">
              The principles that guide every decision, from design to delivery.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-8"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-purple flex items-center justify-center text-white mb-5">
                  <value.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-dark">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Walk Beyond Limits?
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Explore our full collection and find your next pair.
          </p>
          <Link to="/shop" className="btn-purple inline-flex">
            Shop Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;