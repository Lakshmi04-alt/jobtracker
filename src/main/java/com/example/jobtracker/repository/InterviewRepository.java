package com.example.jobtracker.repository;

import com.example.jobtracker.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByApplicationId(Long applicationId);

    @Query("SELECT i FROM Interview i WHERE i.application.user.id = :userId AND i.interviewDate >= :now ORDER BY i.interviewDate ASC")
    List<Interview> findUpcomingInterviewsByUser(@Param("userId") Long userId,
                                                  @Param("now") LocalDateTime now);
}
