
import { useState } from "react";
import {
    Star,
    MessageSquare,
    Send,
    CarFront,
    CalendarDays,
} from "lucide-react";

import "./CustomerReviews.css";

const STORAGE_KEY = "driveease_customer_reviews";

const sampleReviews = [
    {
        id: 1,
        vehicleName: "Mercedes-Benz C-Class",
        rating: 5,
        comment:
            "Excellent driving experience! The car was clean, comfortable and delivered on time.",
        date: "2026-12-05",
    },
];

function CustomerReviews({ bookings }) {
    const [reviews, setReviews] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : sampleReviews;
        } catch {
            return sampleReviews;
        }
    });

    const [selectedBooking, setSelectedBooking] = useState("");
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [message, setMessage] = useState("");

    const completedBookings = bookings.filter(
        (booking) => booking.bookingStatus === "Completed"
    );

    const reviewedBookingIds = reviews.map((review) => review.bookingId);

    const eligibleBookings = completedBookings.filter(
        (booking) => !reviewedBookingIds.includes(booking.bookingId)
    );

    const saveReviews = (updatedReviews) => {
        setReviews(updatedReviews);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReviews));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!selectedBooking || !comment.trim()) {
            setMessage("Please select a completed rental and write a comment.");
            return;
        }

        const booking = eligibleBookings.find(
            (item) => item.bookingId === selectedBooking
        );

        if (!booking) {
            setMessage("This booking is not available for review.");
            return;
        }

        const newReview = {
            id: booking.bookingId,
            bookingId: booking.bookingId,
            vehicleName: booking.vehicle?.name || booking.vehicleName,
            rating,
            comment: comment.trim(),
            date: new Date().toISOString().slice(0, 10),
        };

        saveReviews([newReview, ...reviews]);

        setSelectedBooking("");
        setRating(5);
        setComment("");
        setMessage("Your review has been submitted successfully!");
    };

    return (
        <div className="customer-reviews">
            <div className="reviews-heading">
                <div>
                    <p className="overview-eyebrow">YOUR FEEDBACK</p>
                    <h2>My Reviews</h2>
                    <p>Share your experience and help other customers.</p>
                </div>

                <span className="reviews-count">
                    {reviews.length} Reviews
                </span>
            </div>

            <div className="review-form-card">
                <div className="review-form-title">
                    <MessageSquare size={22} />
                    <div>
                        <h3>Write a Review</h3>
                        <p>Review a completed rental experience.</p>
                    </div>
                </div>

                {eligibleBookings.length > 0 ? (
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="review-booking">
                            Select Completed Booking
                        </label>

                        <select
                            id="review-booking"
                            value={selectedBooking}
                            onChange={(event) => setSelectedBooking(event.target.value)}
                        >
                            <option value="">Choose a vehicle</option>

                            {eligibleBookings.map((booking) => (
                                <option
                                    key={booking.bookingId}
                                    value={booking.bookingId}
                                >
                                    {booking.vehicle?.name || booking.vehicleName} (
                                    {booking.bookingId})
                                </option>
                            ))}
                        </select>

                        <label>Your Rating</label>

                        <div className="review-star-selector">
                            {[1, 2, 3, 4, 5].map((value) => (
                                <button
                                    key={value}
                                    type="button"
                                    aria-label={`Rate ${value} out of 5 stars`}
                                    onClick={() => setRating(value)}
                                    className={value <= rating ? "selected" : ""}
                                >
                                    <Star
                                        size={27}
                                        fill={value <= rating ? "currentColor" : "none"}
                                    />
                                </button>
                            ))}
                            <span>{rating}/5</span>
                        </div>

                        <label htmlFor="review-comment">
                            Your Experience
                        </label>

                        <textarea
                            id="review-comment"
                            rows="4"
                            placeholder="Tell us about your rental experience..."
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            maxLength={500}
                        />

                        <div className="review-form-footer">
                            <span>{comment.length}/500 characters</span>

                            <button type="submit">
                                <Send size={16} />
                                Submit Review
                            </button>
                        </div>

                        {message && (
                            <p className="review-feedback" role="status">
                                {message}
                            </p>
                        )}
                    </form>
                ) : (
                    <p className="review-no-eligible">
                        You need a completed rental without an existing review
                        before you can submit a new review.
                    </p>
                )}
            </div>

            <div className="review-history-heading">
                <h3>Your Submitted Reviews</h3>
            </div>

            {reviews.length === 0 ? (
                <div className="reviews-empty-state">
                    <Star size={40} />
                    <h3>No Reviews Yet</h3>
                    <p>Your submitted reviews will appear here.</p>
                </div>
            ) : (
                <div className="reviews-list">
                    {reviews.map((review) => (
                        <article className="review-card" key={review.id}>
                            <div className="review-card-icon">
                                <CarFront size={25} />
                            </div>

                            <div className="review-card-content">
                                <h4>{review.vehicleName}</h4>

                                <div className="review-card-stars">
                                    {[1, 2, 3, 4, 5].map((value) => (
                                        <Star
                                            key={value}
                                            size={15}
                                            fill={value <= review.rating ? "currentColor" : "none"}
                                        />
                                    ))}
                                </div>

                                <p>{review.comment}</p>

                                <div className="review-card-date">
                                    <CalendarDays size={14} />
                                    {review.date}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CustomerReviews;
