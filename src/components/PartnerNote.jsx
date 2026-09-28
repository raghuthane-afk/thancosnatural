export default function PartnerNote() {
    return (
        <section className="w-full bg-white mx-auto py-6 md:py-10">
            <div className="max-w-7xl mx-auto px-4">
                {/* Title */}
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 mb-4">
                    Note
                </h2>

                {/* Subtitle */}
                <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-6">
                    Important Information for Aspiring Partners
                </h3>

                {/* Intro Paragraph */}
                <p className="text-gray-700 text-sm md:text-lg leading-relaxed mb-6">
                    Thank you for your interest in becoming part of the Thanco’s family. We’re always excited to connect with
                    passionate entrepreneurs who share our love for quality and innovation.
                </p>

                {/* Bullet Points */}
                <ul className="list-disc pl-6 space-y-4 text-gray-700 text-sm md:text-lg leading-relaxed mb-6">
                    <li>
                        <span className="font-semibold">Email & Whatsapp Msg Only:</span> To help us keep things organised and respond efficiently,
                        we handle all franchise enquiries strictly via email and Whatsapp Message on 9916502035 only. We may not be able to take phone
                        calls about franchise opportunities due to the high volume of interest we receive.
                    </li>
                    <li>
                        <span className="font-semibold">No Automatic Approval:</span> Sending us a franchise enquiry or filling out a form doesn’t
                        automatically mean you’ll be granted a franchise. We carefully review each enquiry based on our business plans and internal
                        criteria, and we reserve the right to approve or decline applications at our sole discretion.
                    </li>
                    <li>
                        <span className="font-semibold">Authorised Middlemen & Agents:</span> We do have some authorised Middlemen & Agents representing
                        Thanco’s. However, we request not to have any direct financial dealing with them.
                    </li>
                    <li>
                        <span className="font-semibold">Be Aware of Scams:</span> Sadly, there are fraudulent parties who may falsely claim to represent
                        Thanco’s. Always check that you’re communicating with the right agent by writing to us on{" "}
                        <a
                            href="mailto:director@thancosnatural.com"
                            className="text-blue-600 hover:underline font-semibold"
                        >
                            director@thancosnatural.com
                        </a>.
                    </li>
                    <li>
                        Please don’t send money or personal information to anyone unless you’re sure you’re dealing directly with us or our authorised agents.
                    </li>
                    <li>
                        <span className="font-semibold">Our Responsibility:</span> Thanco’s cannot take responsibility for any loss or damage caused
                        by dealings with unauthorised individuals or fraudulent activities claiming to be linked to our brand.
                    </li>
                </ul>

                {/* Closing Paragraph */}
                <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
                    We truly value your interest in partnering with us and look forward to exploring genuine opportunities
                    together. Feel free to connect with us through our official channels for further information.
                </p>
            </div>
        </section>
    );
}
