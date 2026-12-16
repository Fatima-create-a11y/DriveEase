
import { useMemo, useState } from "react";
import {
  Star,
  MessageSquare,
  Send,
  CarFront,
  CalendarDays,
  UserRound,
  Award,
  Users,
  ClipboardCheck,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import "./CustomerReviews.css";

const STORAGE_KEY = "driveease_customer_reviews";

const getStoredReviews = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

function CustomerReviews({ bookings = [] }) {
  const { user } = useAuth();

  const currentEmail = user?.email?.toLowerCase() || "";
  const currentName = user?.name || "DriveEase Customer";

  const [reviews, setReviews] = useState(getStoredReviews);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  // All completed bookings belonging to this customer.
  const completedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "Completed"
  );

  // Only this customer's reviews.
  const myReviews = reviews.filter(
    (review) =>
      review.customerEmail?.toLowerCase() === currentEmail
  );

  // A customer can review each completed booking only once.
  const eligibleBookings = completedBookings.filter((booking) => {
    return !reviews.some(
      (review) =>
        review.bookingId === booking.bookingId &&
        review.customerEmail?.toLowerCase() === currentEmail
    );
  });

  // Reviews shown according to the selected tab.
  const displayedReviews =
    activeTab === "mine" ? myReviews : reviews;

  // Overall rating for all customers.
  const averageRating = reviews.length
    ? (
        reviews.reduce(
          (total, review) => total + Number(review.rating || 0),
          0
        ) / reviews.length
      ).toFixed(1)
    : "0.0";

  const saveReviews = (updatedReviews) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedReviews)
    );
    setReviews(updatedReviews);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!currentEmail) {
      setMessage("Please log in before submitting a review.");
      return;
    }

    if (!selectedBooking || !comment.trim()) {
      setMessage(
        "Please select a completed rental and write your experience."
      );
      return;
    }

    const booking = eligibleBookings.find(
      (item) => item.bookingId === selectedBooking
    );

    if (!booking) {
      setMessage(
        "This booking has already been reviewed or is unavailable."
      );
      return;
    }

    const newReview = {
      id: `${currentEmail}-${booking.bookingId}`,
      bookingId: booking.bookingId,
      customerName: currentName,
      customerEmail: currentEmail,
      vehicleName:
        booking.vehicle?.name || booking.vehicleName || "Rental Vehicle",
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().slice(0, 10),
    };

    saveReviews([newReview, ...reviews]);

    setSelectedBooking("");
    setRating(5);
    setComment("");
    setActiveTab("mine");
    setMessage("Your review has been submitted successfully!");
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="customer-reviews">

      {/* PAGE HEADING */}
      <div className="reviews-heading">
        <div>
          <p className="overview-eyebrow">CUSTOMER EXPERIENCES</p>
          <h2>Reviews & Ratings</h2>
          <p>
            Discover real experiences shared by the DriveEase community.
          </p>
        </div>

        <span className="reviews-count">
          {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
        </span>
      </div>

      {/* RATING OVERVIEW */}
      <div className="reviews-overview">

        <div className="rating-summary-card">
          <div className="rating-summary-icon">
            <Award size={23} />
          </div>

          <div>
            <span>Overall Rating</span>
            <strong>{averageRating}<small>/5</small></strong>

            <div className="overview-stars">
              {[1, 2, 3, 4, 5].map((value) => (
                <Star
                  key={value}
                  size={14}
                  fill={value <= Math.round(Number(averageRating)) ? "currentColor" : "none"}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="rating-summary-card">
          <div className="rating-summary-icon">
            <Users size={23} />
          </div>

          <div>
            <span>Community Reviews</span>
            <strong>{reviews.length}</strong>
            <small className="summary-description">
              Shared customer experiences
            </small>
          </div>
        </div>

        <div className="rating-summary-card">
          <div className="rating-summary-icon">
            <ClipboardCheck size={23} />
          </div>

          <div>
            <span>My Reviews</span>
            <strong>{myReviews.length}</strong>
            <small className="summary-description">
              Your submitted feedback
            </small>
          </div>
        </div>

      </div>

      {/* WRITE REVIEW FORM */}
      <div className="review-form-card">
        <div className="review-form-title">
          <div className="review-title-icon">
            <MessageSquare size={21} />
          </div>

          <div>
            <h3>Share Your Experience</h3>
            <p>
              Your feedback helps other customers choose their next ride.
            </p>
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
              required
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
                  aria-pressed={rating === value}
                  onClick={() => setRating(value)}
                  className={value <= rating ? "selected" : ""}
                >
                  <Star
                    size={28}
                    fill={value <= rating ? "currentColor" : "none"}
                  />
                </button>
              ))}

              <span>{rating}.0 / 5</span>
            </div>

            <label htmlFor="review-comment">
              Your Experience
            </label>

            <textarea
              id="review-comment"
              rows="4"
              placeholder="Tell us about the vehicle, comfort, service and your overall experience..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={500}
              required
            />

            <div className="review-form-footer">
              <span>{comment.length}/500 characters</span>

              <button type="submit">
                <Send size={16} />
                Submit Review
              </button>
            </div>

          </form>
        ) : (
          <div className="review-no-eligible">
            <ClipboardCheck size={22} />
            <div>
              <strong>No eligible rentals yet</strong>
              <p>
                Once you complete a rental, you can share your experience
                here. Each completed booking can receive one review.
              </p>
            </div>
          </div>
        )}

        {message && (
          <p className="review-feedback" role="status">
            {message}
          </p>
        )}
      </div>

      {/* REVIEW LIST */}
      <div className="review-history-section">

        <div className="review-history-heading">
          <div>
            <h3>Customer Experiences</h3>
            <p>Read what other customers have to say.</p>
          </div>

          <div className="review-tabs">
            <button
              type="button"
              className={activeTab === "all" ? "active" : ""}
              onClick={() => setActiveTab("all")}
            >
              All Reviews
            </button>

            <button
              type="button"
              className={activeTab === "mine" ? "active" : ""}
              onClick={() => setActiveTab("mine")}
            >
              My Reviews ({myReviews.length})
            </button>
          </div>
        </div>

        {displayedReviews.length === 0 ? (
          <div className="reviews-empty-state">
            <Star size={39} />

            <h3>
              {activeTab === "mine"
                ? "You Haven't Reviewed Yet"
                : "No Customer Reviews Yet"}
            </h3>

            <p>
              {activeTab === "mine"
                ? "Your submitted reviews will appear here."
                : "Be the first to share your DriveEase experience."}
            </p>
          </div>
        ) : (
          <div className="reviews-list">
            {displayedReviews.map((review) => (
              <article className="review-card" key={review.id}>

                <div className="review-card-avatar">
                  <UserRound size={23} />
                </div>

                <div className="review-card-content">

                  <div className="review-card-top">
                    <div>
                      <h4>
                        {review.customerName || "DriveEase Customer"}
                      </h4>
                      <span className="review-vehicle-name">
                        <CarFront size={14} />
                        {review.vehicleName}
                      </span>
                    </div>

                    {review.customerEmail?.toLowerCase() === currentEmail && (
                      <span className="my-review-tag">My Review</span>
                    )}
                  </div>

                  <div className="review-card-stars">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <Star
                        key={value}
                        size={15}
                        fill={value <= review.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>

                  <p className="review-comment">
                    {review.comment}
                  </p>

                  <div className="review-card-date">
                    <CalendarDays size={14} />
                    {formatDate(review.date)}
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

export default CustomerReviews;
