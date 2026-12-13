const locationService = require("../services/location.service");

class LocationController {
  // GET /api/locations
  async getAll(req, res) {
    try {
      const locations = await locationService.getAllLocations();
      res.json(locations);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error.message });
    }
  }

  // GET /api/locations/:id/cars (1:M)
  async getCars(req, res) {
    try {
      const cars = await locationService.getLocationCars(req.params.id);
      res.json(cars);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // POST /api/locations
  async create(req, res) {
    try {
      const newLocation = await locationService.createLocation(req.body);
      res.status(201).json(newLocation);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // PUT /api/locations/:id
  async update(req, res) {
    try {
      const updatedLocation = await locationService.updateLocation(
        req.params.id,
        req.body,
      );
      res.json(updatedLocation);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  // DELETE /api/locations/:id
  async delete(req, res) {
    try {
      const result = await locationService.deleteLocation(req.params.id);
      res.json(result);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  // GET /api/users/:id/cars (M:M через rentals)
  async getUserCars(req, res) {
    try {
      const cars = await locationService.getUserRentedCars(req.params.id);
      res.json(cars);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new LocationController();
