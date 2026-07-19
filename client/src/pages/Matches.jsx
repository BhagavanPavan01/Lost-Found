import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const Matches = () => {
    const { reportId } = useParams();
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/reports/matches/${reportId}`);
                setMatches(res.data);
            } catch (error) {
                console.error('Failed to fetch matches', error);
            } finally {
                setLoading(false);
            }
        };
        fetchMatches();
    }, [reportId]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <span className="loading loading-dots loading-md text-primary"></span>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto py-6 px-4 animate-fade-in">
            <div className="mb-6">
                <div className="flex items-center gap-3 mb-1">
                    <Link to="/" className="btn btn-circle btn-ghost btn-sm">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </Link>
                    <h2 className="text-2xl font-bold text-base-content tracking-tight">Potential Matches</h2>
                </div>
                <p className="text-sm text-base-content/70 ml-11">Here is what the algorithm found nearby.</p>
            </div>

            {matches.length === 0 ? (
                <div className="hero bg-base-100 rounded-2xl shadow-sm border border-base-200 py-10 max-w-2xl mx-auto">
                    <div className="hero-content text-center">
                        <div className="max-w-md">
                            <div className="bg-base-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-base-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <h1 className="text-xl font-bold">No matches found right now</h1>
                            <p className="py-3 text-sm text-base-content/70">We continuously scan for new reports. Check back later or make sure your location and category are accurate.</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {matches.map((match) => (
                        <div key={match._id} className="card card-compact lg:card-side bg-base-100 shadow border border-base-200 hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
                            <figure className="lg:w-2/5 h-48 lg:h-auto relative shrink-0">
                                <img src={match.photos?.length > 0 ? match.photos[0].url : `https://placehold.co/400x400/e2e8f0/475569?text=${match.category}`}
                                    alt={match.category} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none' }} />
                                {match.distance && (
                                    <div className="absolute top-2 right-2 badge badge-sm badge-primary font-bold shadow-sm p-2 gap-1">
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        {(match.distance / 1000).toFixed(1)} km
                                    </div>
                                )}
                            </figure>

                            <div className="card-body">
                                <h2 className="card-title capitalize text-lg flex justify-between">
                                    {match.category}
                                    {match.brand && <div className="badge badge-outline text-xs font-normal">{match.brand}</div>}
                                </h2>

                                <p className="text-[11px] text-base-content/60 font-semibold mb-1 flex items-center gap-1 -mt-1">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                    {new Date(match.timeLostOrFound).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                </p>

                                <p className="text-base-content/80 text-[13px] flex-grow leading-snug line-clamp-3">{match.description || 'No description provided.'}</p>

                                <div className="card-actions justify-end mt-2 pt-2 border-t border-base-200">
                                    <button className="btn btn-success btn-sm text-white w-full shadow-sm font-medium">
                                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Claim Match
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Matches;
