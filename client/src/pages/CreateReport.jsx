import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';

// Fix leaflet icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: iconRetina,
    iconUrl: icon,
    shadowUrl: iconShadow,
});

const LocationPicker = ({ position, setPosition }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });
    return position === null ? null : <Marker position={position}></Marker>;
};

const CreateReport = () => {
    const [formData, setFormData] = useState({
        type: 'lost',
        category: '',
        brand: '',
        color: '',
        description: '',
        timeLostOrFound: '',
    });
    const [position, setPosition] = useState(null);
    const [address, setAddress] = useState('');
    const [photo, setPhoto] = useState(null);
    const [uploading, setUploading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGetCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            });
        }
    };

    const handleAddressSearch = async () => {
        if (!address) return;
        try {
            const res = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`);
            if (res.data && res.data.length > 0) {
                setPosition({ lat: parseFloat(res.data[0].lat), lng: parseFloat(res.data[0].lon) });
            } else {
                alert('Address not found');
            }
        } catch (error) {
            console.error('Geocoding error', error);
            alert('Failed to search address');
        }
    };

    const handlePhotoChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setPhoto(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            let photoUrl = '';
            if (photo) {
                // Mocked upload response
                photoUrl = 'https://res.cloudinary.com/demo/image/upload/sample.jpg';
            }

            const payload = {
                ...formData,
                lat: position?.lat,
                lng: position?.lng,
                photos: photoUrl ? [{ url: photoUrl, cloudinaryId: 'mock-id' }] : []
            };

            await axios.post('http://localhost:5000/api/reports', payload);
            navigate('/');
        } catch (error) {
            alert('Failed to create report\n' + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-6 px-4 animate-fade-in">
            <div className="mb-6 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-base-content tracking-tight">Create a Report</h2>
                <p className="mt-1 text-sm text-base-content/70">Provide details about the item below.</p>
            </div>

            <div className="card card-compact bg-base-100 shadow border border-base-200">
                <div className="card-body p-6 sm:p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                            {/* Left Column: Form Details */}
                            <div className="space-y-3">

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="form-control">
                                        <label className="label py-1"><span className="label-text text-xs font-semibold">Report Type</span></label>
                                        <select name="type" value={formData.type} onChange={handleChange} className="select select-sm select-bordered select-primary font-bold">
                                            <option value="lost">Lost Item</option>
                                            <option value="found">Found Item</option>
                                        </select>
                                    </div>
                                    <div className="form-control">
                                        <label className="label py-1"><span className="label-text text-xs font-semibold">Category</span></label>
                                        <input type="text" name="category" value={formData.category} onChange={handleChange}
                                            className="input input-sm input-bordered" required placeholder="Wallet, Phone..." />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="form-control">
                                        <label className="label py-1"><span className="label-text text-xs font-semibold">Brand <span className="text-base-content/40 font-normal">(Opt)</span></span></label>
                                        <input type="text" name="brand" value={formData.brand} onChange={handleChange}
                                            className="input input-sm input-bordered" placeholder="e.g. Apple" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label py-1"><span className="label-text text-xs font-semibold">Color <span className="text-base-content/40 font-normal">(Opt)</span></span></label>
                                        <input type="text" name="color" value={formData.color} onChange={handleChange}
                                            className="input input-sm input-bordered" placeholder="e.g. Black" />
                                    </div>
                                </div>

                                <div className="form-control">
                                    <label className="label py-1"><span className="label-text text-xs font-semibold">Date & Time</span></label>
                                    <input type="datetime-local" name="timeLostOrFound" value={formData.timeLostOrFound} onChange={handleChange}
                                        className="input input-sm input-bordered" required />
                                </div>

                                <div className="form-control">
                                    <label className="label py-1"><span className="label-text text-xs font-semibold">Upload a Photo</span></label>
                                    <input type="file" accept="image/*" onChange={handlePhotoChange} className="file-input file-input-sm file-input-bordered file-input-primary" />
                                </div>

                                <div className="form-control">
                                    <label className="label py-1"><span className="label-text text-xs font-semibold">Description</span></label>
                                    <textarea name="description" value={formData.description} onChange={handleChange}
                                        className="textarea textarea-bordered textarea-sm leading-relaxed h-20" placeholder="Provide distinct markings or contents..."></textarea>
                                </div>
                            </div>

                            {/* Right Column: Location Map */}
                            <div className="flex flex-col">
                                <label className="label py-1"><span className="label-text text-xs font-semibold">Location Map</span></label>

                                <div className="join w-full mb-2">
                                    <input type="text" value={address} onChange={(e) => setAddress(e.target.value)}
                                        placeholder="Enter street or landmark..." className="input input-sm input-bordered join-item flex-1 focus:outline-none" />
                                    <button type="button" onClick={handleAddressSearch} className="btn btn-sm btn-primary join-item">
                                        Search
                                    </button>
                                </div>

                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-[10px] text-base-content/50">Or click directly on map</span>
                                    <button type="button" onClick={handleGetCurrentLocation} className="text-[11px] font-bold text-primary hover:text-primary-focus flex items-center gap-1">
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        Use Device GPS
                                    </button>
                                </div>

                                <div className="border border-base-300 rounded-lg overflow-hidden flex-1 min-h-[220px] relative z-0">
                                    <MapContainer center={position || [51.505, -0.09]} zoom={position ? 15 : 2} className="w-full h-full">
                                        <TileLayer
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                        />
                                        <LocationPicker position={position} setPosition={setPosition} />
                                    </MapContainer>
                                </div>

                                {position && (
                                    <div className="mt-2 text-center text-xs text-primary font-medium bg-primary/10 py-1 rounded">
                                        {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-base-200 flex justify-end">
                            <button type="submit" disabled={uploading} className="btn btn-primary btn-sm sm:btn-md w-full sm:w-auto px-10 shadow-sm">
                                {uploading ? <span className="loading loading-spinner loading-sm"></span> : 'Submit Report'}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateReport;
