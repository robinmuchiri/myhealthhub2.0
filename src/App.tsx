import React, { useState } from "react";
import {
  Heart,
  Activity,
  Scale,
  Ruler,
  TrendingUp,
  Apple,
  Dumbbell,
  Info,
  AlertCircle,
  CheckCircle,
  Clipboard,
} from "lucide-react";

export default function HealthAnalyzer() {
  const [formData, setFormData] = useState({
    bloodPressure: "",
    weight: "",
    height: "",
    age: "",
    gender: "male",
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateBMI = (weight, height) => {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getBPCategory = (bp) => {
    if (bp < 120)
      return {
        category: "Normal",
        color: "text-emerald-700",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        icon: CheckCircle,
      };
    if (bp < 130)
      return {
        category: "Elevated",
        color: "text-amber-700",
        bg: "bg-amber-50",
        border: "border-amber-200",
        icon: Info,
      };
    if (bp < 140)
      return {
        category: "Hypertension Stage 1",
        color: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-200",
        icon: AlertCircle,
      };
    return {
      category: "Hypertension Stage 2",
      color: "text-red-700",
      bg: "bg-red-50",
      border: "border-red-200",
      icon: AlertCircle,
    };
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5)
      return {
        category: "Underweight",
        color: "text-blue-700",
        bg: "bg-blue-50",
        border: "border-blue-200",
      };
    if (bmi < 25)
      return {
        category: "Normal Weight",
        color: "text-emerald-700",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
      };
    if (bmi < 30)
      return {
        category: "Overweight",
        color: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-200",
      };
    return {
      category: "Obese",
      color: "text-red-700",
      bg: "bg-red-50",
      border: "border-red-200",
    };
  };

  const generateRecommendations = (bmi, bpCat, bp) => {
    const recommendations = {
      diet: [],
      exercise: [],
      tips: [],
    };

    // Blood Pressure recommendations
    if (bpCat.category !== "Normal") {
      recommendations.diet.push(
        "Reduce sodium intake to less than 2,300mg per day"
      );
      recommendations.diet.push(
        "Increase potassium-rich foods (bananas, spinach, sweet potatoes)"
      );
      recommendations.diet.push(
        "Follow the DASH diet with plenty of fruits, vegetables, and whole grains"
      );
      recommendations.exercise.push(
        "Engage in 150 minutes of moderate aerobic activity per week"
      );
      recommendations.exercise.push(
        "Include strength training exercises 2 days per week"
      );
      recommendations.tips.push(
        "Monitor your blood pressure regularly at home"
      );
      recommendations.tips.push(
        "Limit alcohol consumption and avoid tobacco products"
      );
    } else {
      recommendations.tips.push(
        "Your blood pressure is within normal range - maintain current lifestyle"
      );
    }

    // BMI recommendations
    const bmiValue = parseFloat(bmi);
    if (bmiValue < 18.5) {
      recommendations.diet.push(
        "Increase calorie intake with nutrient-dense foods"
      );
      recommendations.diet.push(
        "Consume more frequent, smaller meals throughout the day"
      );
      recommendations.diet.push(
        "Include healthy fats such as nuts, avocados, and olive oil"
      );
      recommendations.exercise.push(
        "Focus on resistance training to build muscle mass"
      );
      recommendations.exercise.push(
        "Begin with light strength exercises 3 times per week"
      );
    } else if (bmiValue >= 25) {
      recommendations.diet.push(
        "Create a moderate calorie deficit (300-500 calories daily)"
      );
      recommendations.diet.push(
        "Focus on lean proteins, vegetables, and whole grains"
      );
      recommendations.diet.push(
        "Limit processed foods, sugar-sweetened beverages, and refined carbohydrates"
      );
      recommendations.exercise.push(
        "Combine cardiovascular exercise (walking, swimming, cycling) 5 days weekly"
      );
      recommendations.exercise.push(
        "Add resistance training to preserve lean muscle mass"
      );
      recommendations.tips.push(
        "Target 1-2 pounds of gradual weight loss per week"
      );
    } else {
      recommendations.diet.push(
        "Maintain a balanced diet with variety of fruits and vegetables"
      );
      recommendations.diet.push(
        "Stay adequately hydrated with 8 glasses of water daily"
      );
      recommendations.tips.push(
        "Your weight is within healthy range - focus on maintenance"
      );
    }

    // General health tips
    recommendations.tips.push("Aim for 7-9 hours of quality sleep each night");
    recommendations.tips.push(
      "Practice stress management through meditation, yoga, or deep breathing"
    );
    recommendations.tips.push(
      "Schedule regular check-ups with your healthcare provider"
    );

    return recommendations;
  };

  const analyzeHealth = () => {
    const { bloodPressure, weight, height } = formData;
    const bp = parseInt(bloodPressure);
    const wt = parseFloat(weight);
    const ht = parseFloat(height);

    const bmi = calculateBMI(wt, ht);
    const bpInfo = getBPCategory(bp);
    const bmiInfo = getBMICategory(parseFloat(bmi));
    const recommendations = generateRecommendations(bmi, bpInfo, bp);

    setResults({
      bmi,
      bmiInfo,
      bpInfo,
      bloodPressure: bp,
      recommendations,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Clinical Header */}
        <div className="bg-white border-b-4 border-teal-600 shadow-sm mb-6 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-teal-600 p-3 rounded-lg">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                My Health Hub 2.0
              </h1>
              <p className="text-slate-600 text-sm mt-1">
                Professional Health Assessment System
              </p>
            </div>
          </div>
        </div>

        {/* Patient Information Form */}
        <div className="bg-white border border-slate-200 shadow-sm mb-6">
          <div className="bg-slate-100 border-b border-slate-200 px-6 py-3">
            <div className="flex items-center gap-2">
              <Clipboard className="w-5 h-5 text-slate-600" />
              <h2 className="text-lg font-semibold text-slate-800">
                Patient Health Data Entry
              </h2>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Blood Pressure */}
              <div className="border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-5 h-5 text-teal-600" />
                  <label className="font-semibold text-slate-700">
                    Blood Pressure
                  </label>
                </div>
                <input
                  type="number"
                  name="bloodPressure"
                  value={formData.bloodPressure}
                  onChange={handleInputChange}
                  required
                  placeholder="120"
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
                <span className="text-xs text-slate-600 mt-1 block">
                  Systolic (mmHg)
                </span>
              </div>

              {/* Weight */}
              <div className="border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-3">
                  <Scale className="w-5 h-5 text-teal-600" />
                  <label className="font-semibold text-slate-700">Weight</label>
                </div>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleInputChange}
                  required
                  placeholder="70"
                  step="0.1"
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
                <span className="text-xs text-slate-600 mt-1 block">
                  Kilograms (kg)
                </span>
              </div>

              {/* Height */}
              <div className="border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-3">
                  <Ruler className="w-5 h-5 text-teal-600" />
                  <label className="font-semibold text-slate-700">Height</label>
                </div>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleInputChange}
                  required
                  placeholder="170"
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
                <span className="text-xs text-slate-600 mt-1 block">
                  Centimeters (cm)
                </span>
              </div>

              {/* Age */}
              <div className="border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-teal-600" />
                  <label className="font-semibold text-slate-700">Age</label>
                </div>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  required
                  placeholder="30"
                  className="w-full px-3 py-2 border border-slate-300 bg-white focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
                />
                <span className="text-xs text-slate-600 mt-1 block">Years</span>
              </div>
            </div>

            {/* Gender */}
            <div className="border border-slate-200 p-4 bg-slate-50">
              <label className="font-semibold text-slate-700 block mb-3">
                Gender
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === "male"}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-teal-600"
                  />
                  <span className="text-slate-700">Male</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === "female"}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-teal-600"
                  />
                  <span className="text-slate-700">Female</span>
                </label>
              </div>
            </div>

            <button
              onClick={analyzeHealth}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 font-semibold uppercase tracking-wide transition-colors"
            >
              Generate Health Assessment
            </button>
          </div>
        </div>

        {/* Clinical Results */}
        {results && (
          <div className="space-y-6">
            {/* Vital Signs Assessment */}
            <div className="bg-white border border-slate-200 shadow-sm">
              <div className="bg-slate-100 border-b border-slate-200 px-6 py-3">
                <h2 className="text-lg font-semibold text-slate-800">
                  Vital Signs Assessment
                </h2>
              </div>

              <div className="p-6 grid md:grid-cols-2 gap-6">
                {/* Blood Pressure Results */}
                <div
                  className={`border-l-4 ${results.bpInfo.border.replace(
                    "border-",
                    "border-l-"
                  )} p-4 ${results.bpInfo.bg}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Activity className={`w-6 h-6 ${results.bpInfo.color}`} />
                      <h3 className="font-semibold text-slate-800">
                        Blood Pressure
                      </h3>
                    </div>
                    <results.bpInfo.icon
                      className={`w-5 h-5 ${results.bpInfo.color}`}
                    />
                  </div>
                  <div className="text-3xl font-bold text-slate-800 mb-2">
                    {results.bloodPressure}
                    <span className="text-sm ml-2 text-slate-600 font-normal">
                      mmHg
                    </span>
                  </div>
                  <div
                    className={`inline-block px-3 py-1 text-sm font-semibold ${results.bpInfo.color} border ${results.bpInfo.border} bg-white`}
                  >
                    {results.bpInfo.category}
                  </div>
                </div>

                {/* BMI Results */}
                <div
                  className={`border-l-4 ${results.bmiInfo.border.replace(
                    "border-",
                    "border-l-"
                  )} p-4 ${results.bmiInfo.bg}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Scale className={`w-6 h-6 ${results.bmiInfo.color}`} />
                    <h3 className="font-semibold text-slate-800">
                      Body Mass Index
                    </h3>
                  </div>
                  <div className="text-3xl font-bold text-slate-800 mb-2">
                    {results.bmi}
                    <span className="text-sm ml-2 text-slate-600 font-normal">
                      kg/m²
                    </span>
                  </div>
                  <div
                    className={`inline-block px-3 py-1 text-sm font-semibold ${results.bmiInfo.color} border ${results.bmiInfo.border} bg-white`}
                  >
                    {results.bmiInfo.category}
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Recommendations */}
            <div className="bg-white border border-slate-200 shadow-sm">
              <div className="bg-slate-100 border-b border-slate-200 px-6 py-3">
                <h2 className="text-lg font-semibold text-slate-800">
                  Clinical Recommendations
                </h2>
              </div>

              <div className="p-6 space-y-6">
                {/* Nutritional Guidelines */}
                <div className="border-l-4 border-l-emerald-600 pl-4">
                  <h3 className="text-base font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Apple className="w-5 h-5 text-emerald-600" />
                    Nutritional Guidelines
                  </h3>
                  <ul className="space-y-2">
                    {results.recommendations.diet.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="text-emerald-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Physical Activity Plan */}
                <div className="border-l-4 border-l-blue-600 pl-4">
                  <h3 className="text-base font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Dumbbell className="w-5 h-5 text-blue-600" />
                    Physical Activity Plan
                  </h3>
                  <ul className="space-y-2">
                    {results.recommendations.exercise.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* General Health Recommendations */}
                <div className="border-l-4 border-l-teal-600 pl-4">
                  <h3 className="text-base font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-teal-600" />
                    General Health Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {results.recommendations.tips.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <span className="text-teal-600 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Medical Disclaimer */}
                <div className="border border-amber-200 bg-amber-50 p-4 mt-6">
                  <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-800 font-semibold mb-1">
                        Medical Disclaimer
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        This assessment is for informational and educational
                        purposes only and does not constitute medical advice,
                        diagnosis, or treatment. Always consult with a qualified
                        healthcare professional before making any changes to
                        your diet, exercise routine, or medical treatment plan.
                        In case of emergency, contact your local emergency
                        services immediately.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
