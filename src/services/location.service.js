const locationDao = require("../dao/location.dao");

class LocationService {
  async getAllLocations() {
    const locations = await locationDao.findAll();
    // Повертаємо у вигляді DTO-об'єктів
    return locations.map((l) => ({
      id: l.id,
      city: l.city,
      address: l.address,
    }));
  }

  async getLocationCars(locationId) {
    return await locationDao.getCarsByLocation(locationId);
  }

  async createLocation(locationData) {
    if (!locationData.city || !locationData.address) {
      throw new Error("Необхідно вказати city та address");
    }
    const newId = await locationDao.create(locationData);
    return { id: newId, ...locationData };
  }

  async updateLocation(id, locationData) {
    if (!locationData.city || !locationData.address) {
      throw new Error("Необхідно вказати city та address");
    }
    const affected = await locationDao.update(id, locationData);
    if (affected === 0) {
      throw new Error("Локацію з таким ID не знайдено");
    }
    return { id, ...locationData };
  }

  async deleteLocation(id) {
    const affected = await locationDao.delete(id);
    if (affected === 0) {
      throw new Error("Локацію з таким ID не знайдено");
    }
    return { message: "Локацію успішно видалено" };
  }

  async getUserRentedCars(userId) {
    return await locationDao.getCarsByUser(userId);
  }
}

module.exports = new LocationService();
