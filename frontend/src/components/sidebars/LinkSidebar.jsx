import React from 'react';

const LinkSidebar = ({ selectedLink, setShowSidebar, vehicles, chargingStations, batteries, solarPanels, experiences }) => {
    const renderSidebarContent = () => {
        if (selectedLink && selectedLink.source && selectedLink.target) {
            const { source, target } = selectedLink;

            const sourceId = Number(source.id.split("_")[1]);
            const targetId = Number(target.id.split("_")[1]);

            let sourceInfo = {};
            let targetInfo = {};

            console.log(source.type);

            if (source.type === 'vehicle') {
                sourceInfo = vehicles.find(vehicle => vehicle.id === sourceId);
            } else if (source.type === 'station') {
                sourceInfo = chargingStations.find(station => station.id === sourceId);
            } else if (source.type === 'battery') {
                sourceInfo = batteries.find(battery => battery.id === sourceId);
            } else if (source.type === 'solarPanel') {
                sourceInfo = solarPanels.find(panel => panel.id === sourceId);
            }

            if (target.type === 'vehicle') {
                targetInfo = vehicles.find(vehicle => vehicle.id === targetId);
            } else if (target.type === 'station') {
                targetInfo = chargingStations.find(station => station.id === targetId);
            } else if (target.type === 'battery') {
                targetInfo = batteries.find(battery => battery.id === targetId);
            } else if (target.type === 'solarPanel') {
                targetInfo = solarPanels.find(panel => panel.id === targetId);
            }

            let relatedExperiences = [];

            if (source.type === 'vehicle') {
                relatedExperiences = experiences.filter(exp => exp.vehicle?.id === sourceId && exp.chargingStation?.id === targetId);
            } else if (source.type === 'station') {
                relatedExperiences = experiences.filter(exp => exp.chargingStation?.id === sourceId && exp.battery?.id === targetId);
            } else {
                relatedExperiences = experiences.filter(exp => exp.battery?.id === sourceId && exp.solarPanel?.id === targetId);
            }

            return (
                <div className="h-full">
                    <br />
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">Link Information</h2>
                    <br />
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                        Source: {source.type === 'vehicle'
                            ? sourceInfo.brand + sourceInfo.model || 'Unknown'
                            : source.type === 'station'
                                ? sourceInfo.locationType || 'Unknown'
                                : source.type === 'solarPanel' || source.type === 'battery'
                                    ? sourceInfo.modelNumber || 'Unknown'
                                    : 'Unknown'}
                    </h3>
                    <h3 className="font-semibold text-gray-800 dark:text-white">
                        Target: {target.type === 'vehicle'
                            ? targetInfo.brand + targetInfo.model || 'Unknown'
                            : target.type === 'station'
                                ? targetInfo.locationType || 'Unknown'
                                : target.type === 'solarPanel' || target.type === 'battery'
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
            return <div className="text-[18px] text-gray-400 text-center mt-12">Select a link to view details</div>;
        }
    };

    return (
        <div>
            <div className="bg-white rounded-lg p-4 w-72 h-[30vh] shadow-md mt-5 overflow-y-auto">
                {/* Back Button */}
                <button
                    onClick={() => setShowSidebar(false)}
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
