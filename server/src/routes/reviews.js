import { Router } from "express";
import Review from "../models/Review.js";
import Movie from "../models/Movie.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post('/', protect, async (req, res) => {
  try {
    const { movie, stars, comment } = req.body;
    const review = await Review.create({ movie, stars, comment, user: req.user.id });
    // update movie aggregate
    const agg = await Review.aggregate([ { $match: { movie: review.movie } }, { $group: { _id: '$movie', avg: { $avg: '$stars' }, count: { $sum: 1 } } }]);
    if (agg[0]) await Movie.findByIdAndUpdate(review.movie, { rating: agg[0].avg, ratingsCount: agg[0].count });
    res.status(201).json(await review.populate('user', 'name'));
  } catch (e) { res.status(400).json({ message: e.message }); }
});

router.get('/movie/:id', async (req, res) => {
  const reviews = await Review.find({ movie: req.params.id }).populate('user', 'name');
  res.json(reviews);
});

router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Not found' });
    if (review.user.toString() !== req.user.id && !req.user.isAdmin) return res.status(403).json({ message: 'Not allowed' });
    await review.remove();
    const agg = await Review.aggregate([ { $match: { movie: review.movie } }, { $group: { _id: '$movie', avg: { $avg: '$stars' }, count: { $sum: 1 } } }]);
    if (agg[0]) await Movie.findByIdAndUpdate(review.movie, { rating: agg[0].avg, ratingsCount: agg[0].count });
    else await Movie.findByIdAndUpdate(review.movie, { rating: 0, ratingsCount: 0 });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

export default router;
