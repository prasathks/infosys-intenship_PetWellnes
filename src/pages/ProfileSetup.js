import { useState } from "react";
import BackgroundLayout from "../components/BackgroundLayout";

function ProfileSetup() {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goal, setGoal] = useState("");

  const calculateBMI = (weight, height) => {
    const h = height / 100; // convert cm to meters
    return (weight / (h * h)).toFixed(2);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi >= 18.5 && bmi < 24.9) return "Normal";
    if (bmi >= 25 && bmi < 29.9) return "Overweight";
    return "Obese";
  };

  const handleSave = () => {
    if (!age || !weight || !height || !goal) {
      alert("Please fill all fields");
      return;
    }

    const bmi = calculateBMI(weight, height);
    const category = getBMICategory(bmi);

    const profileData = {
      age,
      weight,
      height,
      goal,
      bmi,
      category
    };

    localStorage.setItem("profile", JSON.stringify(profileData));

    alert("Profile Saved Successfully ✅");

    window.location.href = "/dashboard";
  };

  return (
    <BackgroundLayout>
      <h2>Complete Your Profile</h2>

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <select value={goal} onChange={(e) => setGoal(e.target.value)}>
        <option value="">Select Fitness Goal</option>
        <option value="Weight Loss">Weight Loss</option>
        <option value="Muscle Gain">Muscle Gain</option>
        <option value="General Health">General Health</option>
      </select>

      <button onClick={handleSave}>Save Profile</button>
    </BackgroundLayout>
  );
}

export default ProfileSetup;
