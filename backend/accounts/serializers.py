from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Employee

User = get_user_model()


class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['name', 'email', 'rollNo', 'sex', 'programme', 'department']


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(required=False, allow_blank=True)
    iitkEmail = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    rollNo = serializers.CharField(allow_blank=True, required=False)
    sex = serializers.ChoiceField(choices=User.SEX_CHOICES, required=False, allow_blank=True)
    programme = serializers.CharField(allow_blank=True, required=False)
    department = serializers.CharField(allow_blank=True, required=False)

    def validate_iitkEmail(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError('User with this email already exists')
        return value


class LoginSerializer(serializers.Serializer):
    iitkEmail = serializers.EmailField()
    password = serializers.CharField(write_only=True)


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = ['name', 'email', 'employeeId', 'position', 'department', 'company_name', 'company_id']


class EmployeeRegisterSerializer(serializers.Serializer):
    name = serializers.CharField(required=False, allow_blank=True)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    employeeId = serializers.CharField(allow_blank=True, required=False)
    position = serializers.CharField(allow_blank=True, required=False)
    department = serializers.CharField(allow_blank=True, required=False)
    companyName = serializers.CharField(allow_blank=True, required=False)
    companyId = serializers.CharField(allow_blank=True, required=False)


class EmployeeLoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
