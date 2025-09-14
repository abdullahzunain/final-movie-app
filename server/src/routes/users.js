import { Router } from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
const router = Router();

router.get('/favorites', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.favorites || []);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/favorites/toggle', protect, async (req, res) => {
  try {
    const { movieId } = req.body;
    if (!movieId) return res.status(400).json({ message: 'movieId required' });
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const idx = user.favorites.findIndex(id => id.toString() === movieId);
    if (idx >= 0) user.favorites.splice(idx, 1);
    else user.favorites.push(movieId);
    await user.save();
    await user.populate('favorites');
    res.json({ favorites: user.favorites });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

export default router;
