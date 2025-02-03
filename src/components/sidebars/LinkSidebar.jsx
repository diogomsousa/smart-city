import React from 'react';
import './LinkSidebar.css';

const LinkSidebar = ({ selectedLink, handleBackClick, vehicles, chargingStations, batteries, solarPanels, experiences }) => {
    const renderSidebarContent = () => {
        if (selectedLink && selectedLink.source && selectedLink.target) {
            const { source, target } = selectedLink;

            if (!source || !target) {
                return <div className="no-link-selected">Invalid link data</div>;
            }

            let sourceId = source.id || "";
            let targetId = target.id || "";

            if (!sourceId || !targetId) {
                return <div className="no-link-selected">Invalid link data</div>;
            }

            let resultSource = sourceId.replace(/\D/g, '');
            let resultTarget = targetId.replace(/\D/g, '');

            let typeSource = sourceId.split('_')[0];
            let typeTarget = targetId.split('_')[0];


            let numSource = parseInt(resultSource, 10);
            let numTarget = parseInt(resultTarget, 10);

            numSource = Number(numSource);
            numTarget = Number(numTarget);

            // Find the actual target and source objects based on type

            let sourceInfo = {};
            let targetInfo = {};

            if (typeSource === 'vehicle') {
                sourceInfo = vehicles.find(vehicle => vehicle.id === numSource) || {};
            } else if (typeSource === 'chargingStation') {
                sourceInfo = chargingStations.find(station => station.id === numSource) || {};
            } else if (typeSource === 'battery') {
                sourceInfo = batteries.find(battery => battery.id === numSource) || {};
            } else if (typeSource === 'solarPanel') {
                sourceInfo = solarPanels.find(panel => panel.id === numSource) || {};
            }

            if (typeTarget === 'vehicle') {
                targetInfo = vehicles.find(vehicle => vehicle.id === numTarget) || {};
            } else if (typeTarget === 'chargingStation') {
                targetInfo = chargingStations.find(station => station.id === numTarget) || {};
            } else if (typeTarget === 'battery') {
                targetInfo = batteries.find(battery => battery.id === numTarget) || {};
            } else if (typeTarget === 'solarPanel') {
                targetInfo = solarPanels.find(panel => panel.id === numTarget) || {};
            }

            console.log(sourceInfo);
            console.log(targetInfo);

            let relatedExperiences = [];

            if (typeSource === 'vehicle') {
                relatedExperiences = experiences.filter(exp => exp.vehicle?.id === numSource && exp.chargingStation?.id === numTarget);
            } else if (typeSource === 'chargingStation') {
                relatedExperiences = experiences.filter(exp => exp.chargingStation?.id === numSource && exp.battery?.id === numTarget);
            } else {
                relatedExperiences = experiences.filter(exp => exp.battery?.id === numSource && exp.solarPanel?.id === numTarget);
            }

            console.log(relatedExperiences);

            return (
                <div className="sidebar-content">
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">Link Information</h2>
                    <br />
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                        Source: {typeSource === 'vehicle'
                            ? sourceInfo.model || 'Unknown'
                            : typeSource === 'chargingStation'
                                ? sourceInfo.locationType || 'Unknown'
                                : typeSource === 'solarPanel' || typeSource === 'battery'
                                    ? sourceInfo.modelNumber || 'Unknown'
                                    : 'Unknown'}
                    </h3>
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                        Target: {typeSource === 'vehicle'
                            ? targetInfo.model || 'Unknown'
                            : typeSource === 'chargingStation'
                                ? targetInfo.locationType || 'Unknown'
                                : typeSource === 'solarPanel' || typeSource === 'battery'
                                    ? targetInfo.modelNumber || 'Unknown'
                                    : 'Unknown'}
                    </h3>

                    <div className="flex gap-x-3">
                        <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
                            <div className="relative z-10 size-7 flex justify-center items-center">
                                <div className="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
                            </div>
                        </div>

                        <div className="grow pt-0.5 pb-8">
                            {/* experiences Section */}
                            <div className="mt-4">
                                <h4 className="font-semibold text-gray-800 dark:text-white">Experiences:</h4>
                                <ul className="list-disc pl-5 mt-2">
                                    {relatedExperiences && relatedExperiences.length > 0 ? (
                                        relatedExperiences.map((experience, index) => (
                                            <li key={index} className={experience.feedback ? 'text-green-600' : 'text-red-600'}>
                                                <strong>{experience.feedback ? 'Positive' : 'Negative'}</strong> {experience.comment}
                                                <span className="text-sm text-gray-500">
                                                    {new Date(experience.createdDate).toLocaleString()}
                                                </span>
                                            </li>
                                        ))
                                    ) : (
                                        <li>No experience available.</li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            );
        } else {
            return <div className="no-link-selected">Select a link to view details</div>;
        }
    };

    return (
        <div>
            <div className="link-sidebar">
                {/* Back Button */}
                <button
                    onClick={handleBackClick}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l"
                >
                    Back
                </button>
                {renderSidebarContent()}
            </div>
        </div>
    );
};

export default LinkSidebar;
