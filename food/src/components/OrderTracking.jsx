import React, { useState, useEffect } from 'react';
import { CheckCircle2, ChefHat, Bike, Home, Clock, Check } from 'lucide-react';

function OrderTracking({ activeOrder, onGoHome }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState(25); // 25 minutes remaining

  // Step advancement simulation
  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < 4) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 8000); // Advance step every 8 seconds

    return () => clearInterval(stepInterval);
  }, []);

  // Timer countdown simulation
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev > 1) {
          // decrement minutes
          return prev - 1;
        }
        clearInterval(timerInterval);
        return 0;
      });
    }, 15000); // reduce countdown timer every 15 seconds

    return () => clearInterval(timerInterval);
  }, []);

  const steps = [
    { id: 1, label: 'Order Confirmed', icon: CheckCircle2, desc: 'We have received your order' },
    { id: 2, label: 'Preparing Food', icon: ChefHat, desc: 'The kitchen is preparing your dishes' },
    { id: 3, label: 'Out for Delivery', icon: Bike, desc: 'Our delivery partner is on the way' },
    { id: 4, label: 'Delivered', icon: Home, desc: 'Food arrived at your doorstep!' },
  ];

  return (
    <div className="order-tracking-container animate-fade-in">
      <div className="order-tracking-card">
        <div className="order-tracking-header">
          <div className="badge-success-order">Order Placed Successfully!</div>
          <h2>Track Your Order</h2>
          <p className="order-id-label">Order ID: #FG-{Math.floor(100000 + Math.random() * 900000)}</p>
        </div>

        {/* Live Countdown Clock */}
        <div className="delivery-timer-box">
          <Clock className="timer-icon animate-pulse" size={24} />
          <div>
            <h3>{timeLeft > 0 ? `${timeLeft} mins` : 'Arrived!'}</h3>
            <p>{timeLeft > 0 ? 'Estimated Delivery Time' : 'Bon Appétit! Enjoy your hot meal.'}</p>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="tracking-steps-wrapper">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isCompleted = currentStep > step.id;
            const isActive = currentStep === step.id;
            
            return (
              <div key={step.id} className={`tracking-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
                <div className="step-progress-indicator">
                  <div className="step-node">
                    {isCompleted ? (
                      <Check size={16} strokeWidth={3} />
                    ) : (
                      <StepIcon size={18} />
                    )}
                  </div>
                  {idx < steps.length - 1 && <div className="step-line" />}
                </div>
                
                <div className="step-details">
                  <h4>{step.label}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Details Summary */}
        <div className="tracking-summary-panel">
          <h3>Delivery Summary</h3>
          <div className="summary-row">
            <span className="sum-label">Customer Name</span>
            <span className="sum-value">{activeOrder.name}</span>
          </div>
          <div className="summary-row">
            <span className="sum-label">Deliver To</span>
            <span className="sum-value">{activeOrder.address}</span>
          </div>
          <div className="summary-row">
            <span className="sum-label">Payment Mode</span>
            <span className="sum-value">{activeOrder.paymentMethod}</span>
          </div>
          <div className="summary-row">
            <span className="sum-label">Total Amount Paid</span>
            <span className="sum-value font-bold">₹{activeOrder.amount}</span>
          </div>
        </div>

        <button className="primary-action-btn w-full" onClick={onGoHome}>
          Order Something Else
        </button>
      </div>
    </div>
  );
}

export default OrderTracking;
