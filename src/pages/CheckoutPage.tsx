import { useStore } from '../StoreContext';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShoppingBag, ArrowLeft, ShieldCheck, CreditCard, Truck, CheckCircle2, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';

type CheckoutStep = 'bag' | 'details' | 'payment';

export default function CheckoutPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart, addToCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<CheckoutStep>('bag');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    pincode: '',
    phone: '',
    paymentMethod: 'cod'
  });

  // Bundle Suggestions (Upsell)
  const upsellProducts = useMemo(() => {
    const cartHandles = cart.map(item => item.handle);
    return PRODUCTS.filter(p => !cartHandles.includes(p.handle)).slice(0, 2);
  }, [cart]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      clearCart();
    }, 2500);
  };

  const nextStep = () => {
    if (step === 'bag') setStep('details');
    else if (step === 'details') setStep('payment');
  };

  const prevStep = () => {
    if (step === 'details') setStep('bag');
    else if (step === 'payment') setStep('details');
  };

  if (orderComplete) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-brand-green text-white rounded-full flex items-center justify-center mb-8"
        >
          <ShieldCheck size={40} />
        </motion.div>
        <h2 className="text-3xl font-light tracking-widest mb-4 uppercase">ORDER PLACED SUCCESSFULLY</h2>
        <p className="text-gray-500 mb-8 max-w-md">Thank you, {formData.firstName}! Your order has been confirmed and will be shipped shortly to {formData.city}. A confirmation email has been sent to {formData.email}.</p>
        <button 
          onClick={() => navigate('/')}
          className="px-12 py-4 bg-brand-dark text-white text-[12px] tracking-[0.3em] font-bold hover:bg-brand-gold transition-all"
        >
          CONTINUE SHOPPING
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8">
        <ShoppingBag size={64} className="text-gray-200" />
        <h2 className="text-2xl font-light tracking-widest uppercase">YOUR BAG IS EMPTY</h2>
        <Link 
          to="/" 
          className="px-10 py-4 border border-brand-dark text-[11px] tracking-[0.3em] font-bold hover:bg-brand-dark hover:text-white transition-all"
        >
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F9] min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Progress Bar */}
        <div className="flex items-center justify-center mb-16 max-w-2xl mx-auto">
          <div className="flex flex-col items-center relative z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step === 'bag' ? 'border-brand-gold bg-brand-gold text-white' : 'border-brand-green bg-brand-green text-white'}`}>
              {step !== 'bag' ? <CheckCircle2 size={20} /> : '1'}
            </div>
            <span className="text-[10px] font-bold tracking-widest mt-2 uppercase">Bag</span>
          </div>
          <div className={`flex-grow h-[2px] mx-4 -mt-6 transition-colors ${step !== 'bag' ? 'bg-brand-green' : 'bg-gray-200'}`} />
          <div className="flex flex-col items-center relative z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step === 'details' ? 'border-brand-gold bg-brand-gold text-white' : step === 'payment' ? 'border-brand-green bg-brand-green text-white' : 'border-gray-200 bg-white text-gray-400'}`}>
              {step === 'payment' ? <CheckCircle2 size={20} /> : '2'}
            </div>
            <span className="text-[10px] font-bold tracking-widest mt-2 uppercase">Details</span>
          </div>
          <div className={`flex-grow h-[2px] mx-4 -mt-6 transition-colors ${step === 'payment' ? 'bg-brand-green' : 'bg-gray-200'}`} />
          <div className="flex flex-col items-center relative z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${step === 'payment' ? 'border-brand-gold bg-brand-gold text-white' : 'border-gray-200 bg-white text-gray-400'}`}>
              3
            </div>
            <span className="text-[10px] font-bold tracking-widest mt-2 uppercase">Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {step === 'bag' && (
                <motion.div 
                  key="bag"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-light tracking-widest uppercase">YOUR SELECTIONS</h2>
                    <span className="text-[11px] font-bold text-gray-400 uppercase">{cart.length} ITEMS</span>
                  </div>
                  {cart.map((item) => (
                    <div key={item.handle} className="bg-white luxury-border p-6 flex flex-col sm:flex-row items-center gap-8">
                      <div className="w-24 h-24 flex-shrink-0 bg-gray-50 p-2 rounded-lg">
                        <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow space-y-1 text-center sm:text-left">
                        <h3 className="text-[13px] font-bold tracking-tight uppercase">{item.title}</h3>
                        <p className="text-[11px] text-gray-400 uppercase">{item.category}</p>
                      </div>
                      <div className="flex items-center space-x-8">
                        <div className="flex items-center border border-gray-100 rounded-full px-2">
                          <button onClick={() => updateQuantity(item.handle, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:text-brand-gold">-</button>
                          <span className="w-8 text-center font-bold text-[12px]">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.handle, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:text-brand-gold">+</button>
                        </div>
                        <div className="text-right min-w-[80px]">
                          <p className="text-[14px] font-bold">₹{item.price * item.quantity}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.handle)} className="text-gray-300 hover:text-red-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Bundle Upsell Section */}
                  {upsellProducts.length > 0 && (
                    <div className="mt-12 pt-12 border-t border-gray-100">
                      <h3 className="text-[14px] tracking-[0.2em] font-bold uppercase mb-8">COMPLETE YOUR WELLNESS RITUAL</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {upsellProducts.map((p) => (
                          <div key={p.handle} className="bg-white p-4 luxury-border flex items-center gap-4 group">
                            <div className="w-20 h-20 bg-gray-50 rounded p-2 flex-shrink-0">
                              <img src={p.image} alt={p.title} className="w-full h-full object-contain mix-blend-multiply" />
                            </div>
                            <div className="flex-grow min-w-0">
                              <h4 className="text-[11px] font-bold uppercase truncate">{p.title}</h4>
                              <p className="text-[12px] font-bold text-brand-gold mt-1">₹{p.price}</p>
                              <button 
                                onClick={() => addToCart(p, 1)}
                                className="mt-2 text-[9px] tracking-widest font-bold uppercase flex items-center gap-1 text-brand-dark hover:text-brand-gold transition-colors"
                              >
                                <Plus size={12} />
                                ADD TO BAG
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {step === 'details' && (
                <motion.div 
                  key="details"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-light tracking-widest uppercase">SHIPPING DETAILS</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">First Name</label>
                      <input 
                        type="text" name="firstName" value={formData.firstName} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">Last Name</label>
                      <input 
                        type="text" name="lastName" value={formData.lastName} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="Enter last name"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">Email Address</label>
                      <input 
                        type="email" name="email" value={formData.email} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">Shipping Address</label>
                      <input 
                        type="text" name="address" value={formData.address} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="Street address, apartment, suite, etc."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">City</label>
                      <input 
                        type="text" name="city" value={formData.city} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="City"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">Pincode</label>
                      <input 
                        type="text" name="pincode" value={formData.pincode} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="6-digit Pincode"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-500">Phone Number</label>
                      <input 
                        type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                        className="w-full border-b border-gray-200 py-3 focus:border-brand-gold outline-none text-[14px] bg-transparent"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div 
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-light tracking-widest uppercase">PAYMENT METHOD</h2>
                  <div className="space-y-4">
                    {[
                      { id: 'cod', label: 'Cash on Delivery', icon: Truck },
                      { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI / Net Banking', icon: ShieldCheck }
                    ].map((method) => (
                      <label 
                        key={method.id}
                        className={`flex items-center justify-between p-6 luxury-border cursor-pointer transition-all ${formData.paymentMethod === method.id ? 'bg-brand-gold/5 border-brand-gold' : 'bg-white hover:bg-gray-50'}`}
                      >
                        <div className="flex items-center gap-4">
                          <input 
                            type="radio" name="paymentMethod" value={method.id} 
                            checked={formData.paymentMethod === method.id}
                            onChange={handleInputChange}
                            className="w-4 h-4 accent-brand-gold"
                          />
                          <div className="flex items-center gap-3">
                            <method.icon size={20} className={formData.paymentMethod === method.id ? 'text-brand-gold' : 'text-gray-400'} />
                            <span className="text-[13px] font-bold uppercase tracking-wider">{method.label}</span>
                          </div>
                        </div>
                        {method.id === 'cod' && <span className="text-[10px] text-brand-green font-bold uppercase">Available</span>}
                      </label>
                    ))}
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-gray-50 luxury-border space-y-4">
                      <input type="text" placeholder="Card Number" className="w-full bg-white border border-gray-200 p-3 text-[13px] outline-none" />
                      <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="MM/YY" className="bg-white border border-gray-200 p-3 text-[13px] outline-none" />
                        <input type="text" placeholder="CVV" className="bg-white border border-gray-200 p-3 text-[13px] outline-none" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white luxury-border p-8 sticky top-40 space-y-8 shadow-sm">
              <h2 className="text-[14px] tracking-[0.2em] font-bold uppercase border-b border-gray-100 pb-4">ORDER SUMMARY</h2>
              
              <div className="space-y-4 text-[13px] tracking-wide">
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-[11px] font-bold">Subtotal</span>
                  <span className="font-bold">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase text-[11px] font-bold">Shipping</span>
                  <span className="text-brand-green font-bold uppercase text-[11px]">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between">
                  <span className="font-bold tracking-widest uppercase">TOTAL</span>
                  <span className="font-bold text-lg">₹{cartTotal}</span>
                </div>
              </div>

              <div className="space-y-4">
                {step === 'bag' ? (
                  <button 
                    onClick={nextStep}
                    className="w-full py-5 bg-brand-dark text-white text-[12px] tracking-[0.3em] font-bold hover:bg-brand-gold transition-all uppercase"
                  >
                    PROCEED TO DETAILS
                  </button>
                ) : step === 'details' ? (
                  <div className="space-y-4">
                    <button 
                      onClick={nextStep}
                      disabled={!formData.firstName || !formData.email || !formData.address}
                      className="w-full py-5 bg-brand-dark text-white text-[12px] tracking-[0.3em] font-bold hover:bg-brand-gold transition-all uppercase disabled:bg-gray-300"
                    >
                      CONTINUE TO PAYMENT
                    </button>
                    <button onClick={prevStep} className="w-full text-[10px] tracking-widest font-bold text-gray-400 hover:text-brand-dark uppercase">Back to Bag</button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <button 
                      onClick={handleCheckout}
                      disabled={isProcessing}
                      className="w-full py-5 bg-brand-gold text-white text-[12px] tracking-[0.3em] font-bold hover:bg-brand-dark transition-all uppercase"
                    >
                      {isProcessing ? 'PROCESSING...' : 'PLACE ORDER'}
                    </button>
                    <button onClick={prevStep} className="w-full text-[10px] tracking-widest font-bold text-gray-400 hover:text-brand-dark uppercase">Back to Details</button>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-center justify-center space-x-4 text-gray-400">
                <ShieldCheck size={18} />
                <span className="text-[10px] tracking-widest font-bold uppercase">100% Secure Transaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
