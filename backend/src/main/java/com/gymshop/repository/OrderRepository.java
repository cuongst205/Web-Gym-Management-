package com.gymshop.repository;

import com.gymshop.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Integer> {
    List<Order> findByUser_UserIdOrderByOrderDateDesc(Integer userId);
    List<Order> findByOrderStatus(String status);
    List<Order> findAllByOrderByOrderDateDesc();
}
