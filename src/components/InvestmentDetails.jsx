import { useState } from "react";
import {
    FaCheckCircle,
    FaStore,
    FaIceCream,
    FaCoffee,
    FaTimes,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";

export default function InvestmentDetails({ STORE_IMAGES }) {
    const [modalData, setModalData] = useState(null);

    const models = [
        {
            title: "Kiosk Model",
            color: "bg-yellow-400",
            circleColor: "bg-yellow-200",
            iconColor: "text-yellow-700",
            icon: FaStore,
            textColor: "text-yellow-700",
            images: [
                STORE_IMAGES.Kiosk1,
                STORE_IMAGES.Kiosk2,
                STORE_IMAGES.Kiosk3,
                STORE_IMAGES.Kiosk4,
                STORE_IMAGES.Kiosk5,
                STORE_IMAGES.Kiosk6,
                STORE_IMAGES.Kiosk7,
                STORE_IMAGES.Kiosk8,
                STORE_IMAGES.Kiosk9,
            ],
            details: [
                "Franchise Fee: ₹4 lakhs + GST @ 18% (Non-Negotiable)",
                "Machineries Cost: ₹2 – 3 lakhs (Display freezer, Storage freezer, Waffle Machine, Billing machine, POS software, Steel containers, Mixer, Air Conditioner (AC)) (Cost will be as per actual)",
                "Interior Cost: ₹5 – 8 lakhs Strictly done by Thanco’s (no acceptance of franchisee’s own concepts or third-party interior work) (Cost will be as per actual)",
                "Exterior Cost: ₹1 – 2 lakhs Outdoor panelling and LED board Strictly done by Thanco’s (no acceptance of third-party exterior work) (Cost will be as per actual)",
                "Space Required: 100 – 250 Sqft",
                "Total Investment: ₹12 to ₹17 lakhs",
            ],
        },
        {
            title: "Parlour Model",
            color: "bg-purple-300",
            circleColor: "bg-purple-100",
            iconColor: "text-purple-700",
            icon: FaIceCream,
            textColor: "text-purple-700",
            images: [
                STORE_IMAGES.Parlour1,
                STORE_IMAGES.Parlour2,
                STORE_IMAGES.Parlour3,
                STORE_IMAGES.Parlour4,
                STORE_IMAGES.Parlour5,
                STORE_IMAGES.Parlour6,
                STORE_IMAGES.Parlour7,
                STORE_IMAGES.Parlour8,
                STORE_IMAGES.Parlour9,
            ],
            details: [
                "Franchise Fee: ₹5 lakhs + GST @ 18% (Non-Negotiable)",
                "Machineries Cost: ₹3 – 4 lakhs (Display freezer, Storage freezer, Waffle Machine, Billing machine, POS software, Steel containers, Mixer, Air Conditioner (AC)) (Cost will be as per actual)",
                "Interior Cost: ₹6 – 12 lakhs Strictly done by Thanco’s (no acceptance of franchisee’s own concepts or third-party interior work) (Cost will be as per actual)",
                "Exterior Cost: ₹1 – 2 lakhs Outdoor panelling and LED board Strictly done by Thanco’s (no acceptance of third-party exterior work) (Cost will be as per actual)",
                "Space Required: 250 – 750 Sqft",
                "Total Investment: ₹15 to ₹23 lakhs",
            ],
        },
        {
            title: "Café Model",
            color: "bg-pink-400",
            circleColor: "bg-pink-200",
            iconColor: "text-pink-700",
            icon: FaCoffee,
            textColor: "text-pink-700",
            images: [
                STORE_IMAGES.Cafe1,
                STORE_IMAGES.Cafe2,
                STORE_IMAGES.Cafe3,
                STORE_IMAGES.Cafe4,
                STORE_IMAGES.Cafe5,
                STORE_IMAGES.Cafe6,
                STORE_IMAGES.Cafe7,
                STORE_IMAGES.Cafe8,
                STORE_IMAGES.Cafe9,
            ],
            details: [
                "Franchise Fee: ₹7 lakhs + GST @ 18% (Non-Negotiable)",
                "Machineries Cost: ₹8 – 20 lakhs (Display freezer, Storage freezer, Waffle Machine, Billing machine, POS software, Steel containers, Mixer, Air Conditioner (AC)) (Cost will be as per actual)",
                "Interior Cost: ₹12 – 15 lakhs Strictly done by Thanco’s (no acceptance of franchisee’s own concepts or third-party interior work) (Cost will be as per actual)",
                "Exterior Cost: ₹1 – 2 lakhs Outdoor panelling and LED board Strictly done by Thanco’s (no acceptance of third-party exterior work) (Cost will be as per actual)",
                "Space Required: 750 – 1500 Sqft",
                "Total Investment: ₹27 to ₹56 lakhs",
            ],
        },
    ];

    return (
        <section className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-center text-2xl md:text-4xl font-extrabold text-gray-800 mb-10 uppercase">
                Investment Details
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
                {models.map((model, idx) => {
                    const Icon = model.icon;
                    return (
                        <div
                            key={idx}
                            className="relative border border-gray-200 shadow-lg rounded-lg overflow-hidden"
                        >
                            {/* Thumbnail */}
                            <div
                                className="cursor-pointer group relative"
                                onClick={() =>
                                    setModalData({ images: model.images, currentIndex: 0 })
                                }
                            >
                                <img
                                    src={model.images[0]}
                                    alt={`${model.title} Preview`}
                                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute bottom-2 right-2 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs">
                                    View Images
                                </div>
                            </div>

                            {/* Icon */}
                            {/* <div
                                className={`absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full ${model.circleColor} flex items-center justify-center shadow-md border border-white z-10`}
                            >
                                <Icon className={`w-8 h-8 ${model.iconColor}`} />
                            </div> */}

                            {/* Header */}
                            <div className={`${model.color} pt-4 pb-4 px-4`}>
                                <h3 className="text-center text-lg md:text-xl font-bold text-gray-900 uppercase">
                                    {model.title}
                                </h3>
                            </div>

                            {/* Details */}
                            <div className="bg-white p-4 md:p-6 flex flex-col gap-4">
                                {model.details.map((item, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div>
                                            <FaCheckCircle className={`w-5 h-5 mt-1 ${model.textColor}`} />
                                        </div>
                                        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                                            {item}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Modal */}
            {modalData && (
                <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-10">
                    <button
                        className="absolute top-4 right-4 text-white text-2xl"
                        onClick={() => setModalData(null)}
                    >
                        <FaTimes />
                    </button>

                    <div className="flex items-center justify-center gap-4 bg-white p-1 rounded-lg shadow-lg max-w-[90vw] sm:max-w-md w-full">
                        <button
                            className="text-white text-2xl"
                            onClick={() =>
                                setModalData((md) => ({
                                    ...md,
                                    currentIndex: (md.currentIndex - 1 + md.images.length) % md.images.length,
                                }))
                            }
                        >
                            <FaArrowLeft />
                        </button>

                        <img
                            src={modalData.images[modalData.currentIndex]}
                            alt="model-full"
                            className="object-contain max-h-[60vh] w-full rounded"
                        />

                        <button
                            className="text-white text-2xl"
                            onClick={() =>
                                setModalData((md) => ({
                                    ...md,
                                    currentIndex: (md.currentIndex + 1) % md.images.length,
                                }))
                            }
                        >
                            <FaArrowRight />
                        </button>
                    </div>
                </div>
            )}

        </section>
    );
}
