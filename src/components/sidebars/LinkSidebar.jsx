import React from 'react';
import './LinkSidebar.css';

const LinkSidebar = ({ selectedLink, handleBackClick, vehicles, chargingStations, batteries, solarPanels, experiences }) => {
    const renderSidebarContent = () => {
        if (selectedLink) {
            const { target, source } = selectedLink;

            let targetId = target.id;
            let sourceId = source.id;

            let resultTarget = targetId.replace(/\D/g, '');
            let resultSource = sourceId.replace(/\D/g, '');

            let typeTarget = targetId.split('_')[0];
            let typeSource = sourceId.split('_')[0];

            let numTarget = parseInt(resultTarget, 10);
            let numSource = parseInt(resultSource, 10);

            // Find the actual target and source objects based on type
            let targetInfo = {};
            let sourceInfo = {};

            // For target
            if (typeTarget === 'vehicle') {
                targetInfo = vehicles.find(vehicle => vehicle.id === numTarget) || {};
            } else if (typeTarget === 'chargingStation') {
                targetInfo = chargingStations.find(station => station.id === numTarget) || {};
            } else if (typeTarget === 'battery') {
                targetInfo = batteries.find(battery => battery.id === numTarget) || {};
            } else if (typeTarget === 'solarPanel') {
                targetInfo = solarPanels.find(panel => panel.id === numTarget) || {};
            }

            // For source
            if (typeSource === 'vehicle') {
                sourceInfo = vehicles.find(vehicle => vehicle.id === numSource) || {};
            } else if (typeSource === 'chargingStation') {
                sourceInfo = chargingStations.find(station => station.id === numSource) || {};
            } else if (typeSource === 'battery') {
                sourceInfo = batteries.find(battery => battery.id === numSource) || {};
            } else if (typeSource === 'solarPanel') {
                sourceInfo = solarPanels.find(panel => panel.id === numSource) || {};
            }

            let relatedExperiences;
            console.log(numSource);
            console.log(numTarget);

            if (typeSource === 'vehicle') {
                relatedExperiences = experiences.filter((exp) => exp.vehicle.id === numSource && exp.chargingStation.id === numTarget);
            } else if (typeSource === 'station') {
                relatedExperiences = experiences.filter((exp) => exp.chargingStation.id === numSource && exp.battery.id === numTarget);
            } else {
                relatedExperiences = experiences.filter((exp) => exp.battery.id === numSource && exp.solarPanel.id === numTarget);
            }

            console.log(relatedExperiences);


            return (
                <div className="sidebar-content">
                    <br />
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">Link Information</h2>
                    <br />

                    <div className="flex gap-x-3">
                        <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-neutral-700">
                            <div className="relative z-10 size-7 flex justify-center items-center">
                                <div className="size-2 rounded-full bg-gray-400 dark:bg-neutral-600"></div>
                            </div>
                        </div>

                        <div className="grow pt-0.5 pb-8">
                            {/* Source Information */}
                            {typeSource === 'vehicle' && sourceInfo && sourceInfo.brand && sourceInfo.model && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${sourceInfo.brand} ${sourceInfo.model}`}</strong>
                                </h3>
                            )}
                            {typeSource === 'chargingStation' && sourceInfo && sourceInfo.zipCode && sourceInfo.locationType && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${sourceInfo.zipCode} - ${sourceInfo.locationType}`}</strong>
                                </h3>
                            )}
                            {typeSource === 'battery' && sourceInfo && sourceInfo.modelNumber && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${sourceInfo.modelNumber}`}</strong>
                                </h3>
                            )}
                            {typeSource === 'solarPanel' && sourceInfo && sourceInfo.modelNumber && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${sourceInfo.modelNumber}`}</strong>
                                </h3>
                            )}

                            {/* Target Information */}
                            {typeTarget === 'vehicle' && targetInfo && targetInfo.brand && targetInfo.model && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${targetInfo.brand} ${targetInfo.model}`}</strong>
                                </h3>
                            )}
                            {typeTarget === 'chargingStation' && targetInfo && targetInfo.zipCode && targetInfo.locationType && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${targetInfo.zipCode} - ${targetInfo.locationType}`}</strong>
                                </h3>
                            )}
                            {typeTarget === 'battery' && targetInfo && targetInfo.modelNumber && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${targetInfo.modelNumber}`}</strong>
                                </h3>
                            )}
                            {typeTarget === 'solarPanel' && targetInfo && targetInfo.modelNumber && (
                                <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                                    <strong>{`${targetInfo.modelNumber}`}</strong>
                                </h3>
                            )}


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
