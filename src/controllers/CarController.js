import Car from "../models/Car.js";
import FileService from "../services/FileService.js";

class CarController {
  async GetAll(req, res) {
    try {
      const cars = await Car.find();
      res.status(200).json(cars);
    } catch (err) {
      res.status(404).json("Ошибка при получении машин: " + err);
    }
  }

  async GetById(req, res) {
    try {
      const { id } = req.params;
      const car = await Car.findById(id);

      if (!car) {
        return res.status(404).json("Машина не найдена");
      }

      res.status(200).json(car);
    } catch (err) {
      res.status(400).json("Ошибка при получении машины: " + err);
    }
  }

  async Create(req, res) {
    try {
      let images = [];
      if (req.files && req.files.images) {
        images = await FileService.saveFiles(req.files.images);
      }

      const { brand, model, year, mileage, price, description } = req.body;

      const car = await Car.create({
        brand,
        model,
        year,
        mileage,
        price,
        description,
        images,
        userId: req.user._id,
      });

      res.status(200).json(car);
    } catch (err) {
      res.status(400).json("Ошибка при создании машины: " + err);
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const { brand, model, year, mileage, price, description } = req.body;

      let updateData = { brand, model, year, mileage, price, description };

      if (req.files && req.files.images) {
        const oldCar = await Car.findById(id);
        if (oldCar) {
          await FileService.deleteFiles(oldCar.images);
        }
        updateData.images = await FileService.saveFiles(req.files.images);
      }

      const car = await Car.findOneAndUpdate(
        { _id: id, userId: req.user._id },
        updateData,
        { new: true, runValidators: true }
      );

      if (!car) {
        return res.status(404).json("Машина не найдена или нет прав на изменение");
      }

      res.status(200).json(car);
    } catch (err) {
      res.status(400).json("Ошибка при обновлении машины: " + err);
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;

      const car = await Car.findOneAndDelete({
        _id: id,
        userId: req.user._id,
      });

      if (!car) {
        return res.status(404).json("Машина не найдена или нет прав на удаление");
      }

      await FileService.deleteFiles(car.images);

      res.status(200).json({ message: "Машина удалена" });
    } catch (err) {
      res.status(400).json("Ошибка при удалении машины: " + err);
    }
  }
}

export default new CarController();