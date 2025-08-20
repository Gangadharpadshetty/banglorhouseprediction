import unittest
from server.server import app
from server import util


class TestServerEndpoints(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        util.load_saved_artifacts()
        cls.client = app.test_client()

    def test_get_location_names(self):
        response = self.client.get('/get_location_names')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIn('locations', data)
        self.assertIsInstance(data['locations'], list)
        self.assertGreater(len(data['locations']), 0)

    def test_predict_home_price(self):
        locations = util.get_location_names()
        self.assertIsNotNone(locations)
        self.assertGreater(len(locations), 0)
        sample_location = locations[0]

        response = self.client.post('/predict_home_price', data={
            'total_sqft': '1000',
            'bhk': '2',
            'bath': '2',
            'location': sample_location
        })
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertIn('estimated_price', data)
        self.assertIsInstance(data['estimated_price'], (int, float))


if __name__ == '__main__':
    unittest.main()


