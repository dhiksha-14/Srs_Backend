package com.examly.springapp.aop;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {
    
    private static final Logger logger = LoggerFactory.getLogger(LoggingAspect.class);
    
    @Pointcut("execution(* com.examly.springapp.controller.*.*(..))")
    public void controllerMethods() {}
    
    @Pointcut("execution(* com.examly.springapp.service.*.*(..))")
    public void serviceMethods() {}
    
    @Before("controllerMethods()")
    public void logBeforeController(JoinPoint joinPoint) {
        logger.info("Controller method called: {} with arguments: {}", 
                   joinPoint.getSignature().getName(), joinPoint.getArgs());
    }
    
    @Before("serviceMethods()")
    public void logBeforeService(JoinPoint joinPoint) {
        logger.info("Service method called: {} with arguments: {}", 
                   joinPoint.getSignature().getName(), joinPoint.getArgs());
    }
    
    @AfterReturning(pointcut = "controllerMethods()", returning = "result")
    public void logAfterController(JoinPoint joinPoint, Object result) {
        logger.info("Controller method {} returned: {}", 
                   joinPoint.getSignature().getName(), result);
    }
    
    @AfterThrowing(pointcut = "controllerMethods() || serviceMethods()", throwing = "exception")
    public void logException(JoinPoint joinPoint, Exception exception) {
        logger.error("Exception in method {}: {}", 
                    joinPoint.getSignature().getName(), exception.getMessage());
    }
    
    @Around("serviceMethods()")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        long startTime = System.currentTimeMillis();
        
        Object result = joinPoint.proceed();
        
        long endTime = System.currentTimeMillis();
        logger.info("Method {} executed in {} ms", 
                   joinPoint.getSignature().getName(), (endTime - startTime));
        
        return result;
    }
}
