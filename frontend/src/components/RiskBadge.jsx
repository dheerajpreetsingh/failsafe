// ======================================================
// RISK BADGE COMPONENT
// ======================================================

function RiskBadge({ label }) {

    // ==================================================
    // STYLE MAPPING
    // ==================================================

    const badgeStyles = {

        "LOW RISK":
            "bg-green-100 text-green-700",

        "MODERATE RISK":
            "bg-yellow-100 text-yellow-700",

        "HIGH RISK":
            "bg-orange-100 text-orange-700",

        "SEVERE RISK":
            "bg-red-100 text-red-700",

        "CRITICAL":
            "bg-red-200 text-red-900",
    };


    return (

        <span
            className={`
                px-3
                py-1
                rounded-full
                text-sm
                font-semibold
                whitespace-nowrap

                ${
                    badgeStyles[label]
                    || "bg-gray-100 text-gray-700"
                }
            `}
        >

            {label}

        </span>
    );
}


export default RiskBadge;