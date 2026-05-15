from sqlalchemy.orm import Session
from sqlalchemy import func, or_
from models import Feedback
from schemas import FeedbackCreate, FeedbackUpdate
from typing import Optional, List


def get_all_feedback(db: Session, skip: int = 0, limit: int = 100) -> List[Feedback]:
    return (
        db.query(Feedback)
        .order_by(Feedback.submitted_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_feedback_by_id(db: Session, feedback_id: int) -> Optional[Feedback]:
    return db.query(Feedback).filter(Feedback.feedback_id == feedback_id).first()


def create_feedback(db: Session, feedback: FeedbackCreate) -> Feedback:
    db_feedback = Feedback(**feedback.model_dump())
    db.add(db_feedback)
    db.commit()
    db.refresh(db_feedback)
    return db_feedback


def update_feedback(
    db: Session, feedback_id: int, feedback: FeedbackUpdate
) -> Optional[Feedback]:
    db_feedback = get_feedback_by_id(db, feedback_id)
    if not db_feedback:
        return None
    update_data = feedback.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_feedback, key, value)
    db.commit()
    db.refresh(db_feedback)
    return db_feedback


def delete_feedback(db: Session, feedback_id: int) -> bool:
    db_feedback = get_feedback_by_id(db, feedback_id)
    if not db_feedback:
        return False
    db.delete(db_feedback)
    db.commit()
    return True


def search_feedback(
    db: Session,
    keyword: Optional[str] = None,
    rating: Optional[int] = None,
    program_name: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
) -> List[Feedback]:
    query = db.query(Feedback)
    if keyword:
        query = query.filter(
            or_(
                Feedback.participant_name.ilike(f"%{keyword}%"),
                Feedback.program_name.ilike(f"%{keyword}%"),
                Feedback.comments.ilike(f"%{keyword}%"),
            )
        )
    if rating is not None:
        query = query.filter(Feedback.rating == rating)
    if program_name:
        query = query.filter(Feedback.program_name.ilike(f"%{program_name}%"))
    return (
        query.order_by(Feedback.submitted_at.desc()).offset(skip).limit(limit).all()
    )


def get_stats(db: Session) -> dict:
    total = db.query(func.count(Feedback.feedback_id)).scalar() or 0
    avg_rating = db.query(func.avg(Feedback.rating)).scalar() or 0
    distribution = {}
    for i in range(1, 6):
        count = (
            db.query(func.count(Feedback.feedback_id))
            .filter(Feedback.rating == i)
            .scalar()
        )
        distribution[str(i)] = count or 0
    return {
        "total_feedback": total,
        "average_rating": round(float(avg_rating), 2),
        "rating_distribution": distribution,
    }
