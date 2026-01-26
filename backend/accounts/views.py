from django.contrib.auth import authenticate, get_user_model
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated

from .serializers import RegisterSerializer, LoginSerializer, StudentSerializer
from .serializers import EmployeeRegisterSerializer, EmployeeLoginSerializer, EmployeeSerializer
from .models import Employee, EmployeeToken
import secrets
from django.utils import timezone

User = get_user_model()


class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            email = data['iitkEmail']
            password = data['password']
            user = User.objects.create_user(
                email=email,
                password=password,
                name=data.get('name', ''),
                rollNo=data.get('rollNo', ''),
                sex=data.get('sex', ''),
                programme=data.get('programme', ''),
                department=data.get('department', ''),
            )
            token, _ = Token.objects.get_or_create(user=user)
            return Response({
                'token': token.key,
                'user': StudentSerializer(user).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MeView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response(StudentSerializer(user).data)


class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['iitkEmail']
            password = serializer.validated_data['password']
            user = authenticate(request, username=email, password=password)
            if user is not None:
                token, _ = Token.objects.get_or_create(user=user)
                return Response({'token': token.key, 'user': StudentSerializer(user).data})
            return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EmployeeRegisterView(APIView):
    def post(self, request):
        serializer = EmployeeRegisterSerializer(data=request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            email = data['email']
            if Employee.objects.filter(email=email).exists():
                return Response({'detail': 'Employee with this email already exists'}, status=status.HTTP_400_BAD_REQUEST)
            emp = Employee(
                email=email,
                name=data.get('name', ''),
                employeeId=data.get('employeeId', ''),
                position=data.get('position', ''),
                department=data.get('department', ''),
                company_name=data.get('companyName') or data.get('company_name', ''),
                company_id=data.get('companyId') or data.get('company_id', ''),
            )
            emp.set_password(data['password'])
            emp.save()
            # create token
            key = secrets.token_hex(20)
            token = EmployeeToken.objects.create(employee=emp, key=key)
            # bind serializer model
            EmployeeSerializer.Meta.model = Employee
            return Response({'token': token.key, 'employee': EmployeeSerializer(emp).data}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EmployeeLoginView(APIView):
    def post(self, request):
        serializer = EmployeeLoginSerializer(data=request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            try:
                emp = Employee.objects.get(email=data['email'])
            except Employee.DoesNotExist:
                return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
            if not emp.check_password(data['password']):
                return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
            # create token
            key = secrets.token_hex(20)
            token = EmployeeToken.objects.create(employee=emp, key=key)
            EmployeeSerializer.Meta.model = Employee
            return Response({'token': token.key, 'employee': EmployeeSerializer(emp).data})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class EmployeeMeView(APIView):
    def get(self, request):
        # accept token in several ways for compatibility during development:
        # 1) Authorization: Token <key>
        # 2) X-Employee-Token: <key>
        # 3) ?token=<key>
        auth = request.META.get('HTTP_AUTHORIZATION', '')
        key = None
        if auth.startswith('Token '):
            key = auth.split(' ', 1)[1]
        if not key:
            # try custom header
            key = request.META.get('HTTP_X_EMPLOYEE_TOKEN') or request.META.get('HTTP_X_TOKEN')
        if not key:
            # try query param
            key = request.GET.get('token')
        if not key:
            return Response({'detail': 'Authentication credentials were not provided.'}, status=status.HTTP_401_UNAUTHORIZED)
        try:
            token = EmployeeToken.objects.select_related('employee').get(key=key)
        except EmployeeToken.DoesNotExist:
            return Response({'detail': 'Invalid token'}, status=status.HTTP_401_UNAUTHORIZED)
        emp = token.employee
        EmployeeSerializer.Meta.model = Employee
        return Response(EmployeeSerializer(emp).data)
