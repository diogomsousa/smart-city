package com.evcharging.evcharging_backend.model;

import jakarta.persistence.Embeddable;
import lombok.Data;

@Embeddable
@Data
public class Address {
    private String state;
    private String county;
    private String city;
    private String country;
    private String district;
    private String street;
    private String streetNumber;
    private String postalCode;

}
