package com.theyot.user;

import com.theyot.common.Role;
import com.theyot.common.exception.BadRequestException;
import com.theyot.common.exception.ConflictException;
import com.theyot.security.JwtService;
import com.theyot.user.dto.AuthResponse;
import com.theyot.user.dto.LoginRequest;
import com.theyot.user.dto.OtpVerifyRequest;
import com.theyot.user.dto.RegisterRequest;
import com.theyot.user.dto.UserResponse;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final OtpService otpService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtService jwtService, OtpService otpService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.otpService = otpService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByPhone(request.phone())) {
            throw new ConflictException("Phone number already registered");
        }
        if (request.email() != null && !request.email().isBlank()
                && userRepository.existsByEmail(request.email())) {
            throw new ConflictException("Email already registered");
        }

        User user = new User();
        user.setName(request.name());
        user.setPhone(request.phone());
        user.setEmail(request.email());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.USER);
        user.setVerificationStatus(false);
        userRepository.save(user);

        String otp = otpService.issue(user.getPhone());
        return buildAuth(user, otp);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByPhone(request.identifier())
                .or(() -> userRepository.findByEmail(request.identifier()))
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid credentials");
        }
        return buildAuth(user, null);
    }

    @Transactional
    public UserResponse verifyOtp(OtpVerifyRequest request) {
        User user = userRepository.findByPhone(request.phone())
                .orElseThrow(() -> new BadRequestException("No account for that phone number"));

        if (!otpService.verify(request.phone(), request.code())) {
            throw new BadRequestException("Invalid or expired code");
        }
        user.setVerificationStatus(true);
        userRepository.save(user);
        return UserResponse.from(user);
    }

    private AuthResponse buildAuth(User user, String otp) {
        String token = jwtService.generateToken(user);
        String devOtp = (otp != null && otpService.isDevMode()) ? otp : null;
        return new AuthResponse(token, "Bearer", jwtService.getExpirationMs(),
                UserResponse.from(user), devOtp);
    }
}
