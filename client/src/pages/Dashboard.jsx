import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/reports/my-reports');
                setReports(res.data);
            } catch (error) {
                console.error('Failed to fetch reports', error);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <span className="loading loading-dots loading-md text-primary"></span>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto py-6 px-4 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-base-content tracking-tight">My Active Reports</h1>
                    <p className="text-sm text-base-content/70 mt-1">Track and manage your lost and found items.</p>
                </div>
                <Link to="/create-report" className="btn btn-primary btn-sm sm:btn-md sm:w-auto w-full shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    New Report
                </Link>
            </div>

            {reports.length === 0 ? (
                <div className="hero bg-base-100 rounded-2xl shadow-sm border border-base-200 py-10">
                    <div className="hero-content text-center">
                        <div className="max-w-md">
                            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h1 className="text-xl font-bold">No reports yet</h1>
                            <p className="py-3 text-sm text-base-content/70">Get started by creating a new report if you've lost or found an item.</p>
                            <Link to="/create-report" className="btn btn-primary btn-sm">Create Your First Report</Link>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {reports.map((report) => (
                        <div key={report._id} className="card card-compact bg-base-100 shadow border border-base-200 hover:shadow-lg transition-all duration-300">
                            <figure className="relative h-40">
                                <img src={report.photos?.length > 0 ? report.photos[0].url : `https://placehold.co/400x200/e2e8f0/475569?text=${report.category}`}
                                    alt={report.category} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none' }} />
                                <div className="absolute top-2 left-2 flex gap-1">
                                    <div className={`badge badge-sm border-none shadow-sm font-bold text-white ${report.type === 'lost' ? 'bg-error' : 'bg-success'}`}>
                                        {report.type.toUpperCase()}
                                    </div>
                                    <div className={`badge badge-sm border-none shadow-sm font-bold ${report.status === 'open' ? 'badge-warning' : 'badge-neutral'}`}>
                                        {report.status.toUpperCase()}
                                    </div>
                                </div>
                            </figure>

                            <div className="card-body">
                                <h2 className="card-title capitalize text-base flex justify-between">
                                    {report.category}
                                    {report.brand && <div className="badge badge-outline text-xs font-normal">{report.brand}</div>}
                                </h2>
                                <p className="text-[11px] text-base-content/50 font-medium flex items-center gap-1 -mt-1">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    {new Date(report.timeLostOrFound).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                </p>
                                <p className="line-clamp-2 text-base-content/70 text-[13px] flex-grow leading-snug">{report.description || 'No description provided.'}</p>

                                <div className="card-actions justify-end mt-2 pt-2 border-t border-base-100">
                                    <Link to={`/matches/${report._id}`} className="btn btn-outline btn-primary btn-sm w-full font-medium">
                                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                        Find Matches
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
