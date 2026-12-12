// import React from 'react';
// import { Star, MessageSquareQuote, CheckCircle } from 'lucide-react';
// import { testimonialsData } from '../data/portfolioData';

// export default function Testimonials() {
//   return (
//     <section id="testimonials" className="testimonials-section">
//       <div className="container">
//         {/* Header */}
//         <div className="section-header">
//           <div className="section-tag">
//             <MessageSquareQuote size={14} />
//             <span>Endorsements</span>
//           </div>
//           <h2 className="section-title">
//             Client & Teammate <span className="text-gradient-cyber">Reviews</span>
//           </h2>
//           <p className="section-subtitle">
//             What leaders and engineering peers say about my work ethic, code quality, and delivery speed.
//           </p>
//         </div>

//         {/* Testimonials Grid */}
//         <div className="testimonials-grid">
//           {testimonialsData.map((item) => (
//             <div key={item.id} className="glass-panel testimonial-card">
//               <div>
//                 <div className="testimonial-rating">
//                   {[...Array(item.rating)].map((_, i) => (
//                     <Star key={i} size={16} fill="#f59e0b" color="#f59e0b" />
//                   ))}
//                 </div>
//                 <p className="testimonial-text">"{item.content}"</p>
//               </div>

//               <div className="testimonial-author">
//                 <img
//                   src={item.avatar}
//                   alt={item.name}
//                   className="testimonial-avatar"
//                   loading="lazy"
//                 />
//                 <div>
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
//                     <span className="testimonial-name">{item.name}</span>
//                     <CheckCircle size={14} color="var(--accent-emerald)" />
//                   </div>
//                   <div className="testimonial-role">{item.role}</div>
//                   <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', marginTop: '2px' }}>
//                     Project: {item.project}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
