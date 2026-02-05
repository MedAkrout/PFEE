package com.assurance.ProjetPFE.repository;

import com.assurance.ProjetPFE.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import org.springframework.stereotype.Repository;
@Repository


public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
