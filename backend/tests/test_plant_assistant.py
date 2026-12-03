import unittest

from app.services.plant_assistant import answer_plant_question


class PlantAssistantTests(unittest.TestCase):
    def test_watering_question(self):
        response = answer_plant_question("How often should I water my snake plant?")
        self.assertIn("snake plant", response.lower())
        self.assertIn("water", response.lower())

    def test_light_question(self):
        response = answer_plant_question("Does my monstera need bright light?")
        self.assertIn("monstera", response.lower())
        self.assertIn("bright", response.lower())

    def test_fallback_question(self):
        response = answer_plant_question("Can you tell me about my plant?"
        )
        self.assertIn("general plant care", response.lower())


if __name__ == "__main__":
    unittest.main()
