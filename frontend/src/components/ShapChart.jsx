import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";


// ======================================================
// SHAP CHART COMPONENT
// ======================================================

function ShapChart({ data }) {

    // ==================================================
    // EMPTY STATE
    // ==================================================

    if (!data || data.length === 0) {

        return (

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow-md
                    p-6
                    text-center
                    text-gray-500
                "
            >
                No SHAP explanation data available.
            </div>
        );
    }


    return (

        <div
            className="
                bg-white
                rounded-xl
                shadow-md
                p-6
            "
        >

            {/* ====================================== */}
            {/* TITLE */}
            {/* ====================================== */}

            <h2
                className="
                    text-xl
                    font-bold
                    mb-6
                    text-gray-800
                "
            >
                SHAP Feature Importance
            </h2>


            {/* ====================================== */}
            {/* CHART */}
            {/* ====================================== */}

            <div className="w-full h-[400px]">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <BarChart
                        data={data}
                        layout="vertical"
                        margin={{
                            top: 10,
                            right: 30,
                            left: 40,
                            bottom: 10,
                        }}
                    >

                        {/* ====================== */}
                        {/* GRID */}
                        {/* ====================== */}

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />


                        {/* ====================== */}
                        {/* X AXIS */}
                        {/* ====================== */}

                        <XAxis
                            type="number"
                        />


                        {/* ====================== */}
                        {/* Y AXIS */}
                        {/* ====================== */}

                        <YAxis
                            dataKey="feature"
                            type="category"
                            width={180}
                        />


                        {/* ====================== */}
                        {/* TOOLTIP */}
                        {/* ====================== */}

                        <Tooltip />


                        {/* ====================== */}
                        {/* BARS */}
                        {/* ====================== */}

                        <Bar
                            dataKey="shap_value"
                            radius={[0, 6, 6, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </div>
    );
}


export default ShapChart;