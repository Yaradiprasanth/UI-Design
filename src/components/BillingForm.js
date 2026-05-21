import React, { useState } from 'react';
import '../styles/BillingForm.css';

const BillingForm = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    gstNumber: '',
    panNumber: '',
    premiseHouseNo: '',
    street: '',
    state: '',
    city: '',
    country: '',
    pinCode: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    console.log('Form data saved:', formData);
    // Add save logic here
  };

  const handleCancel = () => {
    setFormData({
      companyName: '',
      email: '',
      gstNumber: '',
      panNumber: '',
      premiseHouseNo: '',
      street: '',
      state: '',
      city: '',
      country: '',
      pinCode: ''
    });
  };

  return (
    <div className="billing-form-container">
      <div className="back-link">
        <span>← Back to plans</span>
      </div>

      <div className="form-section">
        <h2>Review your details</h2>

        <div className="form-group-title">Billing Information</div>

        <div className="form-row">
          <div className="form-column">
            <label htmlFor="companyName">Company Name</label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              placeholder="company"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>
          <div className="form-column">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="abhigyan.parmyavegmenter.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-column">
            <label htmlFor="gstNumber">GST Number (Optional)</label>
            <input
              type="text"
              id="gstNumber"
              name="gstNumber"
              placeholder="GST Number"
              value={formData.gstNumber}
              onChange={handleChange}
            />
          </div>
          <div className="form-column">
            <label htmlFor="panNumber">PAN Number (Optional)</label>
            <input
              type="text"
              id="panNumber"
              name="panNumber"
              placeholder="PAN Number"
              value={formData.panNumber}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-column">
            <label htmlFor="premiseHouseNo">Premise/House no.</label>
            <input
              type="text"
              id="premiseHouseNo"
              name="premiseHouseNo"
              placeholder="Premise/House no."
              value={formData.premiseHouseNo}
              onChange={handleChange}
            />
          </div>
          <div className="form-column">
            <label htmlFor="street">Street</label>
            <input
              type="text"
              id="street"
              name="street"
              placeholder="Street"
              value={formData.street}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-column">
            <label htmlFor="state">State</label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
            >
              <option value="">Select state</option>
              <option value="andhra-pradesh">Andhra Pradesh</option>
              <option value="karnataka">Karnataka</option>
              <option value="tamil-nadu">Tamil Nadu</option>
              <option value="telangana">Telangana</option>
              <option value="maharashtra">Maharashtra</option>
            </select>
          </div>
          <div className="form-column">
            <label htmlFor="city">City</label>
            <select
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
            >
              <option value="">Select city</option>
              <option value="hyderabad">Hyderabad</option>
              <option value="bangalore">Bangalore</option>
              <option value="mumbai">Mumbai</option>
              <option value="delhi">Delhi</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-column">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              placeholder="India"
              value={formData.country}
              onChange={handleChange}
            />
          </div>
          <div className="form-column">
            <label htmlFor="pinCode">Pin Code</label>
            <input
              type="text"
              id="pinCode"
              name="pinCode"
              placeholder="Pincode"
              value={formData.pinCode}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save Details</button>
        </div>
      </div>
    </div>
  );
};

export default BillingForm;
